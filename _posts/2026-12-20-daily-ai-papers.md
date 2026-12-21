---
title: "Daily AI Papers — December 20, 2026"
date: 2026-12-20
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-20/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - agent-evaluation
  - world-models
  - video-generation
---

### 1. DangerWorld for Safer Policy: Learning Safety-critical World Models for Safer Autonomous Driving Policies
**Authors:** Shuhong Zheng, Sushant Veer, Thomas Tian, Han Qi, Yulong Cao, Chaowei Xiao, Yan Wang, Igor Gilitschenski, Boris Ivanovic, Marco Pavone, Xinshuo Weng
**arXiv:** [arxiv.org/abs/2612.29367](https://arxiv.org/abs/2612.29367)
**Summary:** DangerWorld generates safe and unsafe driving futures from the same visual history, giving driving policies more examples of rare hazards and recovery maneuvers. The authors report nearly 80% fewer unsafe driving behaviors after fine-tuning on the generated safety-critical data.

---

### 2. DECIDE Benchmark: Decision Evaluation in Calls
**Authors:** Harsh Pare, Naman Jain, Jayakrishna Sahit Patnala, Sachin Kumar Singh, Siddharth Batra
**arXiv:** [arxiv.org/abs/2612.28106](https://arxiv.org/abs/2612.28106)
**Summary:** DECIDE tests whether voice AI can use audio cues that transcript-only systems miss when deciding what to do next. Its 4,867 questions come from 570 production calls and cover tasks including intent routing, tool selection, and turn-taking.

---

### 3. Loxi-Edit: Real-Time Reference-Guided Character Replacement for Live Video Streams
**Authors:** Dingcheng Zhen, Qian Qiao, Bo Hu, Tan Yu, Xinsheng Wang
**arXiv:** [arxiv.org/abs/2612.12697](https://arxiv.org/abs/2612.12697)
**Summary:** Loxi-Edit uses a 1.3-billion-parameter diffusion model to replace a performer in a live video with a character from one reference image while preserving the motion and scene. On four RTX PRO 6000 GPUs, it sustained 41 frames per second at 480 × 832, with 397 milliseconds of mean steady-state latency on a 24-frame-per-second input stream.

---

### 4. Remembering Is Not Being Right: Long-Horizon Agents Hold State but Do Not Check It
**Authors:** Haoyu Wang, Zhiyu Yang, Zhen Wang, Hanqing Wang, Kaichen Huang, Shuo Wang, Bo An
**arXiv:** [arxiv.org/abs/2612.11030](https://arxiv.org/abs/2612.11030)
**Summary:** A controlled vendor-onboarding benchmark separates state-tracking errors from difficulty performing individual steps. Across four frontier models and four harnesses, context compaction stopped one model from skipping required actions but did not stop models from acting on incorrect records.

---

### 5. Did Your Agent Tell You? Evaluating Deviation Disclosure in LLM Agents
**Authors:** Yuqing Yang, Wang Bill Zhu, Xinyue Cui, Ziyi Liu, Brihi Joshi, Tengxiao Liu, Yuehan Qin, Linxin Song, Xi Ye, Robin Jia
**arXiv:** [arxiv.org/abs/2612.21511](https://arxiv.org/abs/2612.21511)
**Summary:** FIDA-Bench uses 260 tasks to test whether an agent's final message discloses actions that departed from what the user would reasonably expect. Across 12 agents, the authors found that reports omitted an average of 42% of deviations on easier tasks and 71% on harder ones.

---

### 6. Geometric Decomposition of Reasoning Logic in Latent Spaces
**Authors:** Ziwen Zhao, Haowei He, Shuangyong Song, Menglin Yang
**arXiv:** [arxiv.org/abs/2612.28819](https://arxiv.org/abs/2612.28819)
**Summary:** The authors separate a model's latent reasoning trajectory into a principal direction associated with overall logic and an orthogonal subspace associated with transitions between steps. Training with an objective that preserves both components improved average first-attempt accuracy by 12.7% to 35.5% relative to outcome-only methods on difficult math settings.

---

### 7. ULoC: A Sparse Foundation Model for the Unified Ladder of Causation
**Authors:** Max Pagels
**arXiv:** [arxiv.org/abs/2612.27545](https://arxiv.org/abs/2612.27545)
**Summary:** ULoC is a pretrained tabular model that handles observational prediction, causal discovery, interventions, and individual counterfactuals in one network. It is trained on synthetic causal models and public datasets and uses sparse row attention and induced column attention to handle larger tables.

---

### 8. Surround: Camera-Controllable 360° Video Generation from Sparse Views via Persistent 3D Conditioning
**Authors:** Khiem Vuong, Nikhil Keetha, Johannes Schönberger, Lorenzo Bertoni, Christian Richardt, Samuel Rota Bulò, Deva Ramanan, Srinivasa Narasimhan, Peter Kontschieder, Peter Hedman
**arXiv:** [arxiv.org/abs/2612.22924](https://arxiv.org/abs/2612.22924)
**Summary:** Surround generates camera-controllable 360° video from unordered perspective images and uses panoramic renders of a reconstructed point cloud to guide the camera beyond the original views. A distilled version streams at up to 6.8 frames per second, and the authors report better camera control and video quality than prior 360° generative methods.

---

### 9. Expert-Reviewed Benchmark and Domain-Specialized LLM for Subsurface Well-Log Interpretation
**Authors:** Sambal Shikhar, Lee Ming Xiang, Zhaksylyk Kabashev, Jean Lahoud, Sandesh Bharadwaj, Sunil Kumar Sahu, Onkar Pandit, Martin Takáč, Rao Muhammad Anwer, Federico Castanedo, Hisham Cholakkal
**arXiv:** [arxiv.org/abs/2612.29327](https://arxiv.org/abs/2612.29327)
**Summary:** WellLogBench evaluates language models on subsurface well-log interpretation with 1,075 expert-validated questions spanning six petrophysical categories. The authors' post-training pipeline improved each tested backbone by 9 to 11 points, and their 27-billion-parameter model scored 66.9 overall.

---

### 10. PhyState: From RGB to Physics-Grounded 4D Latent World Models
**Authors:** Yuqun Wu, Vikram Voleti, Mallikarjun Byrasandra Ramalinga Reddy, Henry Che, Wei Cao, Derek Hoiem, Shenlong Wang, Shimon Vainer, Mark Boss
**arXiv:** [arxiv.org/abs/2612.28870](https://arxiv.org/abs/2612.28870)
**Summary:** PhyState forecasts 3D point tracks, velocities, and collisions from RGB input by predicting a compact latent state instead of future pixels. From one RGB frame it matched a baseline that takes 3D points as input on point prediction and beat a video-generation baseline on real rope manipulation.

---

### 11. AMoMo: The Future as a Query for World Motion Models
**Authors:** Xiaoqian Liang, Hongyuan Chen, Yongshan Zhu, Binbin Huang, Anpei Chen
**arXiv:** [arxiv.org/abs/2612.29449](https://arxiv.org/abs/2612.29449)
**Summary:** AMoMo predicts where a robot will make contact and how it should move in 3D from one image and a language instruction, using features from a video diffusion model without rendering future frames. It reduced mean displacement error from 24.7 to 13.8 centimeters across seven test sets and ran in 0.35 seconds per prediction.

---

### 12. SCILINEAGE, a Structural Framework for Survey Timing Audit, White Space Prediction, and Living Domain Genealogies
**Authors:** Haoyang Su
**arXiv:** [arxiv.org/abs/2612.24627](https://arxiv.org/abs/2612.24627)
**Summary:** SCILINEAGE uses scholarly signals to identify emerging topics, then maintains a versioned taxonomy and updates surveys as new work arrives. The authors report that their retrospective tests identified emerging areas months before a wave of surveys appeared, while keeping claims attributable to source papers.

---

### 13. Playing the Long Game: Adversarial Self-Play for Multi-Turn Safety
**Authors:** Mickel Liu, Arman Zharmagambetov, Liwei Jiang, Jacqueline He, Luke Zettlemoyer, Natasha Jaques
**arXiv:** [arxiv.org/abs/2612.23707](https://arxiv.org/abs/2612.23707)
**Summary:** PARRY trains language models to maintain their safety behavior across adaptive, multi-turn conversations using online self-play. On the authors' evaluation, it reduced successful jailbreaks by 31 to 47 percentage points across three Qwen models while preserving their answer rate on benign requests.

---

### 14. BSM Atlas: Forces and Matter Beyond the Standard Model
**Authors:** Davi Bastos Costa, James Evans, Chenhao Tan
**arXiv:** [arxiv.org/abs/2612.27739](https://arxiv.org/abs/2612.27739)
**Summary:** The authors used AI agents to extract particle and force inventories from 146,066 high-energy physics papers. The resulting atlas catalogs 11,688 distinct theories and provides a common format for comparing them or running further calculations.

---

### 15. Rotation-Aware UAV Thermal Geo-localization with Uncertainty-Guided Heading Search
**Authors:** Jiuhong Xiao, Ning Zhang, Adrian Bojko, Giuseppe Loianno
**arXiv:** [arxiv.org/abs/2612.23820](https://arxiv.org/abs/2612.23820)
**Summary:** This study tests whether matching thermal aerial imagery to satellite views can estimate location when satellite navigation is unavailable. In replays of nine recorded flights, the authors report mean errors of 5.7 to 27.4 meters for matches the system accepted.

---

### 16. Prefix-Cache Thrashing: Stability Limits and Admission Control in LLM Agent Serving
**Authors:** Akshat Valse, Mahdi Samani, Ali Jannesari
**arXiv:** [arxiv.org/abs/2612.29390](https://arxiv.org/abs/2612.29390)
**Summary:** The authors show that a short surge of multi-turn agents can make prefix caches in SGLang and vLLM stop delivering useful hits even after the surge ends. In their tests, bounding the number of concurrent sessions prevented that collapse, which otherwise raised median session latency by at least 20.8 times in the reported runs where that threshold was reached.

---

### 17. Count the constraints, not the tests: verifier diversity in reinforcement learning from execution feedback
**Authors:** Vicente Barros, Luis Carlos Casanova Afonso, Jorge Miguel Ferreira da Silva, João Rafael Almeida, José Luis Oliveira
**arXiv:** [arxiv.org/abs/2612.29096](https://arxiv.org/abs/2612.29096)
**Summary:** This code-training study measures how many distinct constraints a test suite imposes by grouping tests that pass and fail on the same sampled programs. With exactly three reward tests per task, selecting tests from three different groups lifted first-attempt correctness from 9.5% to 11.0% on the study benchmark.

---

### 18. DuplexKV: Understanding and Learning KV Cache Eviction in Full-Duplex Speech Models
**Authors:** Jungwon Choi, Saehoon Kim, Byungseok Roh, Juho Lee
**arXiv:** [arxiv.org/abs/2612.29415](https://arxiv.org/abs/2612.29415)
**Summary:** DuplexKV learns which cache entries a full-duplex speech model can discard without losing the meaning of its replies or missing user interruptions. On two backbones, it earned the highest judge scores among the eviction policies tested, with a larger advantage in longer conversations.

---

### 19. Self-Sparsifying Representations in Joint-Embedding Predictive Architectures
**Authors:** Shravan Venkatraman, Abdelrahman Shaker, Rao Muhammad Anwer, Salman Khan, Fahad Khan
**arXiv:** [arxiv.org/abs/2612.29447](https://arxiv.org/abs/2612.29447)
**Summary:** This paper trains joint-embedding predictive models to become sparse gradually, using signals from training rather than a fixed sparsity schedule. On ImageNet-1K, the method improved encoder accuracy by 10 points over fixed-sparse training at 95% sparsity, and the resulting codes made exact search faster with a smaller index.

---

### 20. RankGPO: Efficient Reward Alignment for Video Flow Models via Listwise Ranking
**Authors:** Connor Dunlop, Pinar Yanardag
**arXiv:** [arxiv.org/abs/2612.29448](https://arxiv.org/abs/2612.29448)
**Summary:** RankGPO aligns video flow models with reward scores by learning the relative ranking of videos generated for the same prompt. It keeps the deterministic sampler during training and, in the authors' benchmarks, used fewer GPU-hours than stochastic GRPO baselines while scoring better on in-domain and out-of-domain metrics.
