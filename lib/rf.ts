import modelData from "./model.json";

type TreeNode =
  | { leaf: true; values: number[] }
  | { leaf: false; feature: number; threshold: number; left: number; right: number };

interface RFModel {
  symptoms: string[];
  classes: string[];
  trees: TreeNode[][];
}

const model = modelData as RFModel;

export const SYMPTOM_KEYS = model.symptoms;
export const DISEASE_CLASSES = model.classes;

function traverse(tree: TreeNode[], x: number[]): number[] {
  let idx = 0;
  // root is always node 0 per sklearn's exported tree_ structure
  // we walk using left/right child indices until we hit a leaf
  // guard against malformed trees with a max-iteration safety cap
  for (let steps = 0; steps < tree.length; steps++) {
    const node = tree[idx];
    if (node.leaf) return node.values;
    idx = x[node.feature] <= node.threshold ? node.left : node.right;
  }
  const fallback = tree[idx];
  return fallback.leaf ? fallback.values : new Array(DISEASE_CLASSES.length).fill(0);
}

/**
 * Runs the forest on a symptom vector (same order as SYMPTOM_KEYS, values 0/1)
 * and returns disease -> probability, sorted descending.
 */
export function predict(vector: number[]): { disease: string; probability: number }[] {
  const totals = new Array(DISEASE_CLASSES.length).fill(0);
  for (const tree of model.trees) {
    const values = traverse(tree, vector);
    const sum = values.reduce((a, b) => a + b, 0) || 1;
    for (let c = 0; c < values.length; c++) {
      totals[c] += values[c] / sum;
    }
  }
  const numTrees = model.trees.length;
  const result = DISEASE_CLASSES.map((disease, i) => ({
    disease,
    probability: totals[i] / numTrees,
  }));
  result.sort((a, b) => b.probability - a.probability);
  return result;
}

/**
 * Given the current known vector (1 = present, 0 = absent/unknown) and the
 * set of symptom indices already asked about, picks the next most useful
 * symptom to ask about — the one that best splits the current leading
 * candidate diseases apart, using tree split features weighted by how often
 * they're used near the root (a cheap proxy for information gain).
 */
export function suggestNextSymptom(
  vector: number[],
  askedIndices: Set<number>
): number | null {
  const featureScore = new Array(SYMPTOM_KEYS.length).fill(0);

  for (const tree of model.trees) {
    // walk down the path this vector currently takes; weight earlier
    // (closer to root) splits higher since they separate more cases
    let idx = 0;
    let depth = 0;
    for (let steps = 0; steps < tree.length; steps++) {
      const node = tree[idx];
      if (node.leaf) break;
      if (!askedIndices.has(node.feature)) {
        featureScore[node.feature] += 1 / (depth + 1);
      }
      idx = vector[node.feature] <= node.threshold ? node.left : node.right;
      depth++;
    }
  }

  let bestIdx = -1;
  let bestScore = 0;
  for (let f = 0; f < featureScore.length; f++) {
    if (askedIndices.has(f)) continue;
    if (featureScore[f] > bestScore) {
      bestScore = featureScore[f];
      bestIdx = f;
    }
  }
  return bestIdx === -1 ? null : bestIdx;
}
