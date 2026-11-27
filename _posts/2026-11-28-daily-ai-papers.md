---
title: "Daily AI Papers — November 28, 2026"
date: 2026-11-28
permalink: /blog/ai-papers/2026/11/daily-ai-papers-11-28/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - agent-learning
  - multimodal-models
  - efficient-learning
---

### 1. Instruction-Following Evaluation for Large Language Models
**Authors:** Jeffrey Zhou, Tianjian Lu, Swaroop Mishra, Siddhartha Brahma, Sujoy Basu, Yi Luan, Denny Zhou, Le Hou
**arXiv:** [arxiv.org/abs/2311.07911](https://arxiv.org/abs/2311.07911)
**Summary:** IFEval evaluates instruction following with around 500 prompts built from 25 types of mechanically verifiable constraints, avoiding reliance on human or LLM judges. The paper reports results for two available language models and releases a reproducible benchmark and evaluation code.

---

### 2. ToolSmith: An Automatic Tool-Generation Framework for Multimodal Search Agents
**Authors:** Rui Sun, Junhua Huang, Luca Zancato, Md Mofijul Islam, Kai-Wei Chang
**arXiv:** [arxiv.org/abs/2611.31198](https://arxiv.org/abs/2611.31198)
**Summary:** ToolSmith automatically creates and reuses tools for multimodal search agents instead of relying on a fixed, hand-crafted tool library. Evaluations on three in-domain and ten out-of-domain benchmarks using a VLM judge report consistent improvements across agent scales, with larger backbones benefiting more.

---

### 3. LoopTitan: What Does Parameter Revisit Buy a Mixture-of-Experts?
**Authors:** Zichen Tian, Yudong Lu, Xuansheng Wu, Na Zou, Xia Hu, Guanchu Wang, Qianru Sun
**arXiv:** [arxiv.org/abs/2611.34821](https://arxiv.org/abs/2611.34821)
**Summary:** LoopTitan isolates parameter revisiting in looped mixture-of-experts architectures using matched non-revisit controls, finding that most gains come from network shape, optimizer choice, and added compute rather than revisiting itself. Its LoopTitan-Base matches the strongest looped recipe under Muon without revisiting or residual scaling, and the authors release 17 pretrained models.

---

### 4. LayoutRecall: Preserving Appearance in Multi-Round 3D Layout-Controlled Image Editing
**Authors:** Yankuan Chi, Xin Lin, Baihan Yang, Yuheng Liu, Jason Li, Truong Nguyen
**arXiv:** [arxiv.org/abs/2611.33885](https://arxiv.org/abs/2611.33885)
**Summary:** LayoutRecall preserves object appearance across multi-round 3D layout-controlled image edits by storing image latents on box surfaces and retrieving them in the target view. Geometry-aligned conditioning and a correspondence loss guide a FLUX.2 editor, with evaluation on the new LayoutLoop benchmark and real-scene data.

---

### 5. Evaluating Memanto on DolphinBench for AI Agents
**Authors:** Suleman Khan, Rasa Rahnema, Tara Khani, Majid Fekri, Fattane Zarrinkalam
**arXiv:** [arxiv.org/abs/2611.28231](https://arxiv.org/abs/2611.28231)
**Summary:** Memanto completes 503 of 600 memory-dependent simulated workplace tasks on DolphinBench, reaching 83.83% success with at most six iterations in the reported Hermes configuration. The paper reports lower cost and latency than previously published configurations but explicitly notes that differing agent backbones make this a complete-system comparison rather than an isolated memory-method comparison.

---

### 6. When Every Rollout Fails: Splicing Learner-Conditioned Options into Long-Horizon Agent RL
**Authors:** Haowen Hou, Yicheng Liu, Zhen Huang, Jiaqi Wang
**arXiv:** [arxiv.org/abs/2611.34777](https://arxiv.org/abs/2611.34777)
**Summary:** SPLICE addresses all-fail reinforcement-learning groups by inserting bounded proposal-model options into failed learner trajectories and valuing them through current-policy continuations. Across software-engineering and deep-research settings, it improves over GRPO by 2.8 to 9.8 percentage points while reducing costly proposal-model computation.

---

### 7. Collect for Coverage, Replay with Evidence: Adaptive and Efficient On-Policy Distillation for Long-Horizon Agents
**Authors:** Haowen Hou, Gen Li, Ruilin Li, Yicheng Liu, Zhen Huang, Shuai Dong, Congcong Wang, Kaiwen Tuo, Hongrui Wu, Zelin Peng, Kanghui Tian, Ji Zhao, Dianyi Wang, Jiaqi Wang
**arXiv:** [arxiv.org/abs/2611.34756](https://arxiv.org/abs/2611.34756)
**Summary:** CARE-OPD improves long-horizon on-policy distillation by combining student-seeded teacher completions, confidence gating, and replay allocation based on downstream execution evidence. On SWE-bench Verified, it reports 59.5% task success while reducing training time by 45% and environment actions by 44% relative to asynchronous online distillation.

---

### 8. DemoFoundry: Toward Scalable Photorealistic Robot Data with Coding Agents and Generative Rendering
**Authors:** Ruixiang Wang, Xinyue Yao, Xuanning Zhou, Yueci Deng, Yongyi Su, Kui Jia
**arXiv:** [arxiv.org/abs/2611.34671](https://arxiv.org/abs/2611.34671)
**Summary:** DemoFoundry couples coding agents, physics simulation, and generative rendering to create photorealistic robot demonstrations with aligned states and actions. Policies trained on its generated demonstrations outperform raw-simulation training and approach training on an equal number of real demonstrations in the reported experiments.

---

### 9. BiSAT: Bidirectionally Aligned Semantic-Acoustic Tokenization for Speech Language Models
**Authors:** Y. Lu, L. Wang, S. Okada
**arXiv:** [arxiv.org/abs/2611.30723](https://arxiv.org/abs/2611.30723)
**Summary:** BiSAT learns separate semantic and acoustic representations coupled by a shared quantization index, yielding one low-bitrate discrete speech stream without a fixed semantic teacher. Its BiSAT-TTS system pairs an autoregressive text-speech model with a flow-matching decoder and matches or surpasses evaluated speech-language-model TTS baselines with less training data.

---

### 10. Guarding with Judgment: Learning to Intervene for Multimodal Safety
**Authors:** Jipei He, Cheng Cheng, Liuguo Wang, Zihan Wen, Changlin Yu, Wentao Song, Suyun Zhao
**arXiv:** [arxiv.org/abs/2611.28849](https://arxiv.org/abs/2611.28849)
**Summary:** JudiAct learns four multimodal safety actions, allow, warn, review, and refuse, from evidence-grounded audits rather than binary safety labels alone. On JudiBench it improves request and answer Macro-F1 by more than 28 percentage points over its 4B backbone, and reduces MM-SafetyBench attack success from 40.78% to 25.30%.

---

### 11. Decision-Native Multimodal Clinical Modeling via Anatomical Grounding and Confidence Calibration
**Authors:** Juntao Jiang, Wenqi Zhong, Guangyu Guo, Dexia Chen, Yilong Hu, Yunhao Bai, Zhenyu Yi, Jianwei Xu, Tony C. W. Mok, Muxuan Gao, Ling Zhang, Yong Liu, Jiangning Zhang, Zhongwei Qiu
**arXiv:** [arxiv.org/abs/2611.32993](https://arxiv.org/abs/2611.32993)
**Summary:** Radev combines anatomy-guided visual compression, direct candidate prediction, and counterfactual confidence training for structured decisions from volumetric CT. The authors introduce CT-Verdict and report improved decision accuracy and confidence calibration, including evaluation under distribution shift.

---

### 12. Edit Recommendation: Can LLMs Anticipate Edit Requests from Users, and When?
**Authors:** Daisuke Kikuta
**arXiv:** [arxiv.org/abs/2611.21155](https://arxiv.org/abs/2611.21155)
**Summary:** EditRecBench studies whether language models can anticipate users' artifact-edit requests using real conversations from WildChat-4.8M. A trained decision gate filters hard-to-predict cases and raises pass@5 among displayed suggestions by 12 to 25 points at a reported threshold.

---

### 13. When Does Reasoning Help Entity Disambiguation? Small LLMs In-Domain and Under Shift
**Authors:** Samy Haffoudhi, Fabian M Suchanek, Nils Holzenberger
**arXiv:** [arxiv.org/abs/2611.30334](https://arxiv.org/abs/2611.30334)
**Summary:** The paper compares pointwise, listwise, and reasoning-based entity-disambiguation components in small language models across classical, few-shot, and true zero-shot settings. Reasoning offers negligible in-domain benefit but becomes decisive under strong domain shift, while reranker uncertainty helps locate disagreements between approaches.

---

### 14. Generation as Reverse Encoding
**Authors:** Cheng Shi, Sibei Yang, Hanzhong Guo, Yipeng Qin, Pietro Lio, Yizhou Yu
**arXiv:** [arxiv.org/abs/2611.34782](https://arxiv.org/abs/2611.34782)
**Summary:** RevFlow generates images by reversing a frozen encoder's hierarchy from deep semantic representations through shallower appearance features to pixels, sharing a DiT backbone across stages. On ImageNet at 256 by 256 resolution, it reports 1.96 FID for a 690M model after five epochs and 2.85 FID for its XL model with one sampling step per stage after adaptation.

---

### 15. Reading, Not Adapting: Unlocking Frozen Visual Knowledge for AI-Generated Image Detection
**Authors:** Yuncheng Guo, Ying Dong, Xiaodong Gu
**arXiv:** [arxiv.org/abs/2611.34719](https://arxiv.org/abs/2611.34719)
**Summary:** ReMoT detects AI-generated images by reading aligned RGB and wavelet evidence across a fully frozen visual foundation model without writing back to its representations. With 3,074 trainable parameters, it reports 91.2% average accuracy across eight benchmark groups, supporting structured readout instead of backbone adaptation.

---

### 16. Efficient Video Retrieval Augmented Generation via Token Allocation
**Authors:** Ayush Barik, Fan Lai, Francis Y. Yan
**arXiv:** [arxiv.org/abs/2611.32938](https://arxiv.org/abs/2611.32938)
**Summary:** Lembas formulates video retrieval-augmented generation as a shared-budget token-allocation problem over frames and subtitles, solving a diminishing-value objective with iterative water filling. It reports up to 7.2 percentage points higher accuracy at comparable compute, and up to 1.5 points higher multi-turn accuracy with 1.7 to 17.3 times fewer TFLOPs.

---

### 17. DetourBench: Trajectory-Level Evaluation of Interactive Agents with Exact Minimum-Action Bounds
**Authors:** Hanlin Tian, Sihan Zhu, Zhao Yang, Yuxiang Wang, Zhiquan Hu, Yu Mi, Hongquan Zhu, Qiufei Hu
**arXiv:** [arxiv.org/abs/2611.20844](https://arxiv.org/abs/2611.20844)
**Summary:** DetourBench builds finite interactive environments whose minimum action counts and recoverable residual work can be computed exactly, separating final success from trajectory efficiency. Across 375 scored episodes, success and attainment rank model endpoints differently, revealing distinctions hidden by endpoint-only evaluation.

---

### 18. Damped Atomic Wave Integration Neurons (DAWIN): A Universal Primitive for Continuous-Time Spatiotemporal Learning
**Authors:** Byunggu Yu, Justin Kim
**arXiv:** [arxiv.org/abs/2611.30025](https://arxiv.org/abs/2611.30025)
**Summary:** DAWIN integrates time-dependent wave excitation into a local complex state through closed-form damped evolution, offering a continuous-time neural primitive without numerical differential-equation solvers. Across 11 parameter-matched tasks, it outperforms Neural CDE on nine and ReLU-MLP on eight, with an associative Triton prefix scan enabling efficient parallel sequence processing.

---

### 19. Change the Base, Change the Game: Rethinking Pan-sharpening
**Authors:** Jeonghyeok Do, Geunhyuk Youk, Munchurl Kim
**arXiv:** [arxiv.org/abs/2611.32002](https://arxiv.org/abs/2611.32002)
**Summary:** PanBase constructs a sharper multispectral starting point from panchromatic detail and low-resolution spectral observations using closed-form sensor calibration rather than neural training. Inserted into existing pan-sharpening backbones under matched training budgets, it improves most reported metrics and yields 4.4 times faster training convergence on average.

---

### 20. Markdown Is Not a Firewall: four coding agents, one rules file, four boundaries
**Authors:** Sandeep Dhuri
**arXiv:** [arxiv.org/abs/2611.27112](https://arxiv.org/abs/2611.27112)
**Summary:** The study tests a repository rules file across four coding agents and controlled boundaries, finding that the file acts as advice while an external gate blocks forbidden requests. It reports lower pooled hidden-test scores with the file and explicitly discloses a run-script error that prevents conclusions about the file's effect at three HTTP boundaries.
