import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { coverPages } from '../src/reader/covers';
import { stories } from '../stories';
import { readReferencePlan, referencePath, referencesForPage, validateReferences } from './art-references';

interface ImageReview {
  reportFile: string;
  reviewer: string;
  requestedModel: string;
  requestedReasoning: string;
  countsTowardFullSceneApproval?: boolean;
  assets?: {
    key: string;
    file: string;
    sha256: string;
    result: string;
    referenceHashes?: { file: string; sha256: string }[];
    resolvesFindingsFrom?: string[];
  }[];
}

const imageReviews: ImageReview[] = readdirSync('docs/art-reviews')
  .filter((file) => file.endsWith('.json'))
  .map((file) => ({ ...JSON.parse(readFileSync(`docs/art-reviews/${file}`, 'utf8')), reportFile: file }))
  .filter((report) => report.reviewer && Array.isArray(report.assets));

const sha256 = (file: string) => createHash('sha256').update(readFileSync(file)).digest('hex');
const sameFile = (reviewedFile: string, file: string) => reviewedFile === file || reviewedFile.endsWith(`/${file}`);

// Check the WebP container and canvas size without requiring the image conversion tools.
// https://developers.google.com/speed/webp/docs/riff_container
function webpSize(file: string) {
  const image = readFileSync(file);
  assert.ok(image.length >= 30, `Incomplete WebP: ${file}`);
  assert.equal(image.toString('ascii', 0, 4), 'RIFF', file);
  assert.equal(image.toString('ascii', 8, 12), 'WEBP', file);
  assert.equal(image.readUInt32LE(4) + 8, image.length, `Wrong WebP file length: ${file}`);
  const format = image.toString('ascii', 12, 16);
  if (format === 'VP8X') return [image.readUIntLE(24, 3) + 1, image.readUIntLE(27, 3) + 1];
  if (format === 'VP8L') {
    const bits = image.readUInt32LE(21);
    return [(bits & 0x3fff) + 1, ((bits >>> 14) & 0x3fff) + 1];
  }
  assert.equal(format, 'VP8 ', file);
  return [image.readUInt16LE(26) & 0x3fff, image.readUInt16LE(28) & 0x3fff];
}

test('library thumbnails and their full covers have the intended dimensions', () => {
  for (const { id, start } of stories) {
    const dir = `stories/${id}`;
    const cover = `${dir}/cover.webp`;
    const source = existsSync(cover) ? cover : `${dir}/images/${coverPages[id] ?? start}.webp`;
    assert.deepEqual(webpSize(source), [1200, 800], source);
    assert.deepEqual(webpSize(`${dir}/library.webp`), [600, 400], id);
  }
});

for (const story of stories) {
  test(`${story.id}: every page has a game WebP illustration`, () => {
    const files = story.pages.map((page) => `stories/${story.id}/images/${page.id}.webp`);
    assert.deepEqual(files.filter((file) => !existsSync(file)), [], 'Missing scene illustrations');
    const unused = readdirSync(`stories/${story.id}/images`).filter((file) =>
      file.endsWith('.webp') && !files.includes(`stories/${story.id}/images/${file}`));
    assert.deepEqual(unused, [], 'Move retired illustrations out of the game bundle');
    for (const file of files) assert.deepEqual(webpSize(file), [1200, 800], file);
  });
  if (['echoes-of-hoth', 'isla-nublar-after-hours', 'the-last-broadcast'].includes(story.id)) {
    test(`${story.id}: every extended-game page has its own illustration`, () => {
      const hashes = story.pages.map((page) => createHash('sha256')
        .update(readFileSync(`stories/${story.id}/images/${page.id}.webp`)).digest('hex'));
      assert.equal(new Set(hashes).size, story.pages.length, 'Repeated images cannot substitute for the extended illustration set');
    });
    test(`${story.id}: every final illustration and reference passes two independent Sol reviews`, () => {
      const references = readReferencePlan(story);
      const assets = [
        ...references.map((reference) => ({
          key: `${story.id}/reference/${reference.id}`,
          file: referencePath(story, reference),
          references: [] as string[],
        })),
        ...story.pages.map((page) => ({
          key: `${story.id}/scene/${page.id}`,
          file: `stories/${story.id}/images/${page.id}.webp`,
          references: referencesForPage(references, page).map((reference) => referencePath(story, reference)),
        })),
      ];
      const incomplete: string[] = [];
      for (const asset of assets) {
        if (!existsSync(asset.file) || asset.references.some((file) => !existsSync(file))) {
          incomplete.push(`${asset.key}: missing final file or reference`);
          continue;
        }
        const hash = sha256(asset.file);
        const referenceHashes = asset.references.map((file) => ({ file, hash: sha256(file) }));
        const reviewsOfImage = imageReviews.flatMap((report) => (report.assets ?? [])
          .filter((review) => review.key === asset.key && review.sha256 === hash && sameFile(review.file, asset.file))
          .map((review) => ({ report, review })));
        const currentReviews = reviewsOfImage.filter(({ review }) => referenceHashes.every(({ file, hash }) =>
          review.referenceHashes?.some((reference) => sameFile(reference.file, file) && reference.sha256 === hash)));
        const reviewers = new Set(currentReviews
          .filter(({ report, review }) => report.countsTowardFullSceneApproval !== false
            && review.result === 'pass' && report.requestedModel === 'gpt-6.1-sol'
            && ['high', 'xhigh'].includes(report.requestedReasoning))
          .map(({ report }) => report.reviewer));
        const unresolved = reviewsOfImage.some(({ report, review }) => review.result === 'fail'
          && !currentReviews.some((resolution) => resolution.report.reviewer === report.reviewer
            && resolution.review.result === 'pass' && resolution.review.resolvesFindingsFrom?.includes(report.reportFile)));
        if (unresolved) incomplete.push(`${asset.key}: unresolved finding on current image`);
        else if (reviewers.size < 2) incomplete.push(`${asset.key}: ${reviewers.size}/2 independent current-hash approvals`);
      }
      assert.deepEqual(incomplete, [], 'Replaced images or references require fresh independent reviews');
    });
  }
}

test('all installed stories have reviewed sheets covering every recurring subject', () => {
  for (const story of stories) validateReferences(story, readReferencePlan(story));
});

test('missing, unreviewed and replaced sheets block export', () => {
  const story = stories[0];
  const references = readReferencePlan(story);
  assert.throws(() => validateReferences(story, references, '/missing-art-reference-test-root'), /Missing/);
  assert.throws(() => validateReferences(story, references.map((r) => ({ ...r, reviewedSha256: undefined }))), /Unreviewed/);
  assert.throws(() => validateReferences(story, references.map((r) => ({ ...r, reviewedSha256: 'changed' }))), /changed reference/);
});

test('new recurring subjects and invalid page mappings cannot silently bypass references', () => {
  const story = stories[0];
  const references = readReferencePlan(story);
  const extra = { ...story, art: { ...story.art, cast: { ...story.art.cast, newProp: 'A recurring prop' } } };
  assert.throws(() => validateReferences(extra, references), /missing reference coverage for newProp/);
  assert.throws(() => validateReferences(story, references.map((r) => ({ ...r, pages: ['MISSING'] }))), /unknown page/);
  assert.throws(() => validateReferences(story, [...references, references[0]]), /duplicate reference/);
});

test('scene references follow actual cast, including optional companions and landmarks', () => {
  const goonies = stories.find((story) => story.id === 'fratelli-run')!;
  const refs = readReferencePlan(goonies);
  const slothPages = goonies.pages.filter((page) => referencesForPage(refs, page).some((r) => r.id === 'sloth-v2')).map((page) => page.id);
  assert.deepEqual(slothPages, ['D07', 'D08', 'E11']);
  const future = stories.find((story) => story.id === 'stopped-clocks')!;
  for (const id of ['S01', 'S02', 'S03', 'E01']) {
    const page = future.pages.find((page) => page.id === id)!;
    assert.ok(!page.cast?.includes('bracelet'));
    assert.match(page.imagePrompt, /wrists are bare/i);
    assert.ok(referencesForPage(readReferencePlan(future), page).some((r) => r.id === 'clock-tower'));
  }
  const ghost = stories.find((story) => story.id === 'return-to-sender')!;
  for (const id of ['C01', 'C02', 'C03', 'C04']) {
    const page = ghost.pages.find((page) => page.id === id)!;
    assert.ok(!page.cast?.includes('slimer'));
    assert.ok(!page.cast?.includes('trap'));
    assert.ok(referencesForPage(readReferencePlan(ghost), page).some((r) => r.id === 'courier-kit'));
  }
});
