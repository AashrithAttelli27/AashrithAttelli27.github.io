# Aashrith Attelli · Engineering portfolio

[Visit the portfolio](https://aashrithattelli27.github.io/) · [Printable resume](https://aashrithattelli27.github.io/resume.html)

| Case study | What to explore |
| --- | --- |
| [Sparse FEM solver](https://aashrithattelli27.github.io/#project/fem) | Compare original and reordered solve times across serial CPU, OpenMP and GPU backends. |
| [Unified inference serving](https://aashrithattelli27.github.io/#project/inference) | Follow a multimodal request through vision encoding, prefill and decode. |
| [Aether RISC-V SoC](https://aashrithattelli27.github.io/#project/aether) | See how a stall, redirect or flush changes the next program counter. |
| [FPGA CNN accelerator](https://aashrithattelli27.github.io/#project/cnn) | Inspect the inference cycle breakdown and a simulated digit classification. |
| [ShardCache](https://aashrithattelli27.github.io/#project/cache) | Compare throughput under uniform traffic and a hot key, then inspect tail latency. |
| [StepVM](https://aashrithattelli27.github.io/#project/stepvm) | Follow a multiplication, addition and store or [debug your own program](https://aashrithattelli27.github.io/stepvm/). |
| [Equipment Queue](https://aashrithattelli27.github.io/#project/queue) | Follow a return and retry through a single-unit waitlist. |

## Running locally

Serve the repository with `python3 -m http.server 8080 --bind 127.0.0.1` and open [localhost](http://127.0.0.1:8080/). The site uses static HTML, CSS and JavaScript with no build step or external dependencies.

Project summaries are in `index.html`, case studies in `work.js`, and interactive examples in `exhibits.js`. The examples use recorded measurements or clearly labeled illustrative inputs. The earlier Engineering Notebook remains available [here](https://aashrithattelli27.github.io/notebook/).
