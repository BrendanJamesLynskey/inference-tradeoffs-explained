/**
 * The abbreviations a chapter's pictures, tables and prose use, defined once
 * at the top of its page, before the first of them appears.
 */
const CORE: [string, string][] = [
  ["TTFT", "time to first token"],
  ["TPOT", "time per output token"],
  [
    "ITL",
    "inter-token latency, the gap between a request's consecutive tokens",
  ],
  [
    "p50, p99",
    "the median and the 99th percentile (the value nearly all requests stay under)",
  ],
  ["SLO", "service-level objective, a latency target a request must meet"],
  ["goodput", "requests per second that meet their SLOs"],
  ["J/token", "joules per token"],
];

const EXTRA: Record<string, [string, string][]> = {
  KV: [["KV", "key-value: the stored keys and values of earlier tokens"]],
  HBM: [["HBM", "the GPU's high-bandwidth memory"]],
  FLOPs: [["FLOPs", "floating-point operations"]],
  PCIe: [["PCIe", "the link between a GPU and its host"]],
  PAR: [
    ["TP", "tensor parallelism (TP4: four GPUs per instance)"],
    ["PP", "pipeline parallelism"],
    ["EP", "expert parallelism"],
  ],
  FMT: [
    [
      "FP8, FP4, INT8, INT4",
      "eight- and four-bit floating-point and integer formats",
    ],
    ["BF16", "sixteen-bit brain floating point, the baseline format"],
    [
      "W8A8",
      "eight-bit weights and activations (W4A16: four-bit weights, sixteen-bit activations)",
    ],
  ],
  NET: [["NVLink, InfiniBand, GbE", "GPU-to-GPU links, and gigabit Ethernet"]],
  CED: [["CED", "causal encoder-decoder"]],
  MTP: [
    [
      "MTP",
      "multi-token prediction, an extra head that drafts tokens; γ is the number of drafted tokens per pass",
    ],
  ],
  POOL: [["1P1D", "one prefill instance and one decode instance"]],
  COST: [["$/M tok", "dollars per million output tokens"]],
};

const PER_CHAPTER: Record<string, string[]> = {
  "01-batching-and-chunked-prefill": [],
  "02-paged-kv-and-preemption": ["KV", "HBM", "PCIe"],
  "03-prefix-caching": ["KV", "FLOPs"],
  "04-disaggregation": ["KV", "POOL"],
  "05-heterogeneous-pools": ["FLOPs"],
  "06-kv-handoff-and-compression": ["KV", "NET", "FMT"],
  "07-encoder-only-prefill": ["KV", "FLOPs", "CED"],
  "08-tp-pp-ep": ["KV", "FLOPs", "PAR"],
  "09-quantisation": ["KV", "HBM", "FMT", "PAR"],
  "10-speculative-decoding": ["KV", "FLOPs", "MTP"],
  "11-power-and-energy": ["POOL", "FMT"],
  "12-hardware-and-cost": ["KV", "HBM", "FLOPs", "FMT", "COST"],
  "13-combining-levers": ["KV", "MTP", "FMT"],
  "what-if": ["KV", "MTP", "FMT", "PAR", "POOL"],
};

export function Terms({ slug }: { slug: string }): JSX.Element | null {
  const rows = [
    ...CORE,
    ...(PER_CHAPTER[slug] ?? []).flatMap((k) => EXTRA[k] ?? []),
  ];
  return (
    <p
      className="mt-3 max-w-3xl text-sm text-neutral-600 dark:text-neutral-400"
      data-terms
    >
      <span className="font-medium">Abbreviations on this page. </span>
      {rows.map(([k, d], i) => (
        <span key={k}>
          <strong className="font-semibold">{k}</strong>: {d}
          {i < rows.length - 1 ? "; " : "."}
        </span>
      ))}
    </p>
  );
}
