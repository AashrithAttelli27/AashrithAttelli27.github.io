// Stable project IDs are shared across the website and profile.
const projects = [
  {
    "id": "fem",
    "title": "Sparse FEM Solver",
    "group": "GPU & AI",
    "art": "mesh",
    "tags": [
      "C++",
      "OpenMP",
      "CUDA"
    ],
    "summary": "I contributed to every stage of our CPU and GPU solver project. On a 2.9-million-row system, median solve time fell from 1,166 s on one CPU thread to 109 s on 64.",
    "lead": "Our four-person team built a sparse solver for finite element simulations. I contributed to every part of the project, from matrix reordering and sparse kernels to the CPU and GPU solvers, correctness checks and performance analysis.",
    "sections": [
      [
        "Building and testing the solver",
        "I worked with my teammates on the sparse matrix operations and CUDA solver. In C++, I implemented conjugate gradient with and without Jacobi preconditioning and integrated serial and OpenMP matrix-vector products. I also wrote the benchmark driver and plotted the results across all three backends."
      ],
      [
        "A fair timing comparison",
        "I separated setup, reordering, iteration and verification. The table compares the same Jacobi-preconditioned problem in its original ordering on each backend. The matrix, Bump_2911, has 2,911,419 rows and 127,729,899 nonzero entries."
      ],
      [
        "When convergence is misleading",
        "Rounding error can accumulate in a residual updated inside the iteration. I recomputed the residual from the original matrix and solution, and added iterative refinement with higher-precision residual calculations for difficult cases. That gave us an independent way to decide when to accept a solution."
      ],
      [
        "Was reordering worth it?",
        "On Bump_2911 the 64-thread median fell from 109.19 s to 107.40 s after reordering. That leaves about 1.78 s per solve to pay back preprocessing. The GPU median went the other way, from 13.42 s to 13.54 s. I kept both orderings in the harness because a faster CPU run tells us little about the GPU access pattern."
      ]
    ],
    "figure": 1,
    "table": [
      [
        "Backend",
        "Median solve time"
      ],
      [
        "Serial CPU",
        "1,166.34 s"
      ],
      [
        "OpenMP · 64 threads",
        "109.19 s"
      ],
      [
        "GPU solver",
        "13.42 s"
      ]
    ],
    "caption": "Five solves per backend. All 15 met a relative residual tolerance of 10⁻⁸. Times exclude loading, setup and verification.",
    "role": "Four-person team · CPU and GPU solvers",
    "links": [
      [
        "CPU solver",
        "https://github.com/amkondagu/fem-gpu-solver/blob/final-integration/src/cpu/solver.cpp"
      ],
      [
        "Benchmarks",
        "https://github.com/amkondagu/fem-gpu-solver/blob/final-integration/src/cpu/benchmark.cpp"
      ],
      [
        "Correctness tests",
        "https://github.com/amkondagu/fem-gpu-solver/blob/final-integration/tests/correctness/test_solver.cpp"
      ],
      [
        "Team repository",
        "https://github.com/amkondagu/fem-gpu-solver"
      ]
    ],
    "status": "Team project"
  },
  {
    "id": "inference",
    "title": "Unified Inference Serving",
    "group": "ML systems",
    "art": "wave",
    "tags": [
      "Python",
      "NVIDIA Nsight",
      "NVML"
    ],
    "status": "Ongoing research",
    "summary": "I study how to allocate compute across AI workloads. My current experiments trace multimodal models on NVIDIA GPUs.",
    "lead": "How should a serving system allocate compute when the work changes from one request to the next, and even within a single request? That’s the question behind my research at UT Austin.",
    "sections": [
      [
        "One serving system, different workloads",
        "I’m studying unified inference serving across multimodal models, retrieval-augmented generation, mixture-of-experts models and agentic workflows. The broader goal is to make resource allocation decisions that account for latency and energy use. My current measurements focus on multimodal GPU inference."
      ],
      [
        "Following an image and a question",
        "I deployed and instrumented ModServe and Cornserve on a four-A100 Linux server. I built Python tooling for trace replay and per-process telemetry. In a separate single-GPU study, I isolated vision encoding, prompt prefill and token generation to see how the workload changes between phases."
      ],
      [
        "Matching two views of a GPU kernel",
        "Nsight Systems shows when a kernel ran. Nsight Compute reports metrics such as warp occupancy and memory throughput, but collecting those counters requires replay. I matched the two captures by kernel name, launch dimensions and execution order, then checked that the generated tokens agreed."
      ],
      [
        "Separating power from profiling overhead",
        "I collected board power with NVML while detailed counter profiling was off. Replaying a stable phase makes it easier to study its power demand. Measuring whole-request energy also requires the time spent in queues and moving data between components."
      ],
      [
        "The next question",
        "Which phases benefit from sharing a GPU, and when does interference outweigh the benefit? I want to compare placement policies using the same model, request trace and latency target before drawing conclusions about the serving system."
      ]
    ],
    "role": "UT Austin Systems & Machine Learning Lab · Undergraduate researcher",
    "links": [
      [
        "Profiling script",
        "https://github.com/mllm-energy/subphase-profiling/blob/c18b9b83bcba7b5342cc7e051bf63c31d7657572/NCU-Profiling-Guide/profile_suite.py"
      ],
      [
        "Nsight Compute guide",
        "https://github.com/mllm-energy/subphase-profiling/blob/c18b9b83bcba7b5342cc7e051bf63c31d7657572/NCU-Profiling-Guide/readme.md"
      ]
    ]
  },
  {
    "id": "aether",
    "title": "Aether RISC-V SoC",
    "group": "Hardware",
    "art": "cpu",
    "tags": [
      "SystemVerilog",
      "cocotb",
      "AXI4"
    ],
    "status": "In progress",
    "summary": "I built the fetch and RV64IM decode logic and an AXI4 interface. See how the program counter handles a redirect during a stall.",
    "lead": "I’m building a RISC-V system-on-chip with a collaborator. The first working pieces are an AXI4 interface, program counter control and a combinational RV64IM decoder.",
    "sections": [
      [
        "When two control signals arrive together",
        "Fetch needs a clear rule for what happens when a stall and a redirect coincide. I wrote the program counter logic and exercised reset, sequential fetch, stalls, branches and flushes in eight directed scenarios."
      ],
      [
        "Turning bits into control signals",
        "My combinational decoder extracts operands and immediates, selects an operation and routes it to an execution unit. My tests cover details such as suppressing writes to register zero, sign extension, and invalid encodings."
      ],
      [
        "What runs today",
        "I ran Verilator lint and cocotb on revision 59908e5. One fetch test covering eight scenarios and all nine directed decode tests passed. The main branch contains fetch and the AXI4 interface. The links above point to the tested revision, which also includes decode. The tests cover individual blocks."
      ],
      [
        "What comes next",
        "The next step is register renaming. The wider goal is a four-wide out-of-order core. The reorder buffer, coherent caches and integrated accelerator are still design targets."
      ]
    ],
    "role": "Two-person project · Front-end RTL",
    "links": [
      [
        "Fetch RTL",
        "https://github.com/AashrithAttelli27/aether-soc-project/blob/59908e5f3f68c839dec376bad1c2d6d0cd3910c8/rtl/cpu/fetch/fetch.sv"
      ],
      [
        "Decoder RTL",
        "https://github.com/AashrithAttelli27/aether-soc-project/blob/59908e5f3f68c839dec376bad1c2d6d0cd3910c8/rtl/cpu/decode/decode.sv"
      ],
      [
        "Decode tests",
        "https://github.com/AashrithAttelli27/aether-soc-project/blob/59908e5f3f68c839dec376bad1c2d6d0cd3910c8/tb/cpu/decode/test-decode.py"
      ],
      [
        "Aether repository",
        "https://github.com/AashrithAttelli27/aether-soc-project"
      ]
    ]
  },
  {
    "id": "cnn",
    "title": "FPGA CNN Accelerator",
    "group": "Hardware",
    "art": "array",
    "tags": [
      "Verilog",
      "FPGA",
      "Python"
    ],
    "summary": "I built a digit classifier on a Basys 3 FPGA. Loading inputs took 80% of the inference cycles, even with 64 multiply-accumulate units working in parallel.",
    "lead": "I built a digit classifier for a Basys 3 FPGA. The design reuses one 8×8 array for two convolution layers and the final classifier. Feeding the array took longer than the arithmetic.",
    "sections": [
      [
        "From pixels to a prediction",
        "A UART packet carries a 28×28 grayscale image. My controller gathers small blocks of pixels and streams them into the array. Weights move right, activations move down, and each processing element holds its running sum. ReLU and max pooling reduce the intermediate results before the next layer."
      ],
      [
        "Checking the arithmetic",
        "I compared intermediate tensors and all ten output scores with a Python integer model. Comparing one layer at a time helps separate a tile loading error from an arithmetic error. The example below shows the synthetic digit I used in simulation."
      ],
      [
        "Where the cycles went",
        "In the submitted design, gathering convolution inputs took 62,400 of the 78,323 simulated inference cycles. That leaves 15,923 cycles for everything else in the engine. The first change I’d explore is loading the next tile while the array works on the current one."
      ],
      [
        "Getting the image onto the board",
        "At 100 MHz those cycles correspond to 0.783 ms. Sending the 789-byte packet at 115,200 baud takes about 68.5 ms with serial framing. For an interactive demo, the link matters more than another multiplier."
      ],
      [
        "Fitting the design on the FPGA",
        "The routed build used 8,561 lookup tables, 3,612 flip-flops and eight block RAM tiles. It used no dedicated DSP blocks. The implementation report recorded +0.224 ns of worst setup slack at the 100 MHz target. I tested the bitstream on a Basys 3. The cycle breakdown comes from simulation."
      ]
    ],
    "figure": 1,
    "visual": "digit",
    "role": "Digital design lab · RTL, verification and board testing",
    "status": "Hardware project",
    "links": [
      [
        "Explore the timing model",
        "https://github.com/AashrithAttelli27/AashrithAttelli27.github.io/blob/main/exhibits.js"
      ]
    ]
  }
]
const fixture = {"pixels":[175,176,177,178,179,180,181,182,183,184,185,186,187,188,203,204,205,206,207,208,209,210,211,212,213,214,215,216,231,232,233,234,235,236,237,238,239,240,241,242,243,244,272,273,274,299,300,301,327,328,329,354,355,356,382,383,384,409,410,411,437,438,439,464,465,466,492,493,494,519,520,521,547,548,549,574,575,576,602,603,604,629,630,631,657,658,659],"scores":[-11135,-9958,9313,7864,-40768,-14199,-41318,31007,-16271,-3439]}
