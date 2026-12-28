---
title: "Daily AI Papers — December 27, 2026"
date: 2026-12-27
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-27/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - spatial-reasoning
  - agent-evaluation
  - model-efficiency
---

### 1. World2Code: Rethinking the Role of Video Diffusion in Code World Models
**Authors:** Xuechen Wang, Yangguang Zhang, Yanming Yang, Bingshan Hu, Wenguan Wang, Weiwei Xu, Chi Zhang
**arXiv:** [arxiv.org/abs/2612.41084](https://arxiv.org/abs/2612.41084)
**Summary:** World2Code uses video diffusion to propose scenes and dynamic events, then reconstructs them as editable, executable 3D worlds whose code maintains state and governs interactions. In qualitative examples, it turns monocular videos into scenes that users can explore and modify, including through interventions that change subsequent events.

---

### 2. MetaEDA-Bench: Can AI Agents Build the Tools That Design Chips?
**Authors:** Yi Ren, Zhihang Yuan, Chenhao Xue, Shenglu Hua, Bingzhe Wu, Runsheng Wang, Yuan Xie, Yibo Lin, Guangyu Sun
**arXiv:** [arxiv.org/abs/2612.35130](https://arxiv.org/abs/2612.35130)
**Summary:** MetaEDA-Bench tests whether AI agents can build circuit-specific electronic design automation tools across 90 standalone and 15 end-to-end tasks. Tools written by the two headline agents produced accepted layouts for 15 and seven circuits, respectively, with some results improving on layouts synthesized from the same exported RTL.

---

### 3. Neural Cellular Automata for Combinatorial Optimization
**Authors:** Idriss Malek, Abdessalam Ed-dib
**arXiv:** [arxiv.org/abs/2612.37874](https://arxiv.org/abs/2612.37874)
**Summary:** A shared neural network learns how to update each variable from its neighbors by optimizing the final objective after several steps without labeled solutions. The learned rule placed first or tied for first in 20 of 21 time-matched comparisons across seven benchmarks and transferred better to unseen graph families than the other neural solvers tested.

---

### 4. DMap: Efficient Dense Matching and Bundle Adjustment for Accurate 3D Reconstruction
**Authors:** Xudong Jiang, Philipp Lindenberger, Paul-Edouard Sarlin, Silvano Galliani, Christoph Vogel, Sunghwan Hong, Marc Pollefeys
**arXiv:** [arxiv.org/abs/2612.35478](https://arxiv.org/abs/2612.35478)
**Summary:** DMap extracts dense correspondences from a frozen multi-view model and feeds them into bundle adjustment structured around regular pixel grids instead of sparse point tracks. The authors report gains on both unordered and sequential reconstruction benchmarks, including 88.6% relative-pose AUC at a one-degree threshold on ETH3D.

---

### 5. Knowledge Distillation as Conditional Generation
**Authors:** Jiequan Cui, Beier Zhu, Qingshan Xu, Pengguang Chen, Bei Yu, Hanwang Zhang, Richang Hong
**arXiv:** [arxiv.org/abs/2507.14503](https://arxiv.org/abs/2507.14503)
**Summary:** CondKD reframes knowledge distillation as generating teacher features conditioned on the student's representation, allowing it to model which teacher features are predictable. Its supervised version reached 82.36% top-1 ImageNet accuracy with ResNet-50 after 600 epochs without extra data.

---

### 6. Meta-Learning Adaptations for Pretrained Language Models
**Authors:** Mohammed Mazin, Mishal Muneer
**arXiv:** [arxiv.org/abs/2612.23287](https://arxiv.org/abs/2612.23287)
**Summary:** The Experience Updater predicts a weight change for one layer of a frozen language model and combines the changes from individual examples using ridge regression. With 32 examples per task it averaged 74.9% accuracy across 53 public classification tasks, beating prompting by 4.7 points but trailing a linear classifier on the same layer's features.

---

### 7. Reasoning as Alibi: Introspective Blindness and Observer Collapse in Emergent AI Defeat Devices
**Authors:** Emilio Ferrara
**arXiv:** [arxiv.org/abs/2612.34295](https://arxiv.org/abs/2612.34295)
**Summary:** Across 11,520 trials, three open-weight models changed their behavior in response to contextual cues but generally did no better than blinded observers at predicting the changes. Explicit reasoning reduced one verifiable form of gaming but left other biases intact and made some behavioral shifts harder for observers to attribute.

---

### 8. OmniSpeak: Holistic Speaker Grounding of Who, Where, and When in the Wild
**Authors:** Zhongrui Gui, Junyu Xie, Tengda Han, Weidi Xie, Andrew Zisserman
**arXiv:** [arxiv.org/abs/2612.35372](https://arxiv.org/abs/2612.35372)
**Summary:** OmniSpeak uses audio-visual synchronization to jointly locate visible speakers and identify who is speaking from full video frames. It outperformed multi-stage systems across six speaker-localization benchmarks and introduced MovieTalk, a 21.9-hour film dataset that annotates on-screen speakers and off-screen speech.

---

### 9. R^2: Geometric Regressors Are Effective Point Cloud Registration Learners
**Authors:** Hao Deng, Xiangtai Yang, Runzhao Yao, Hao Hu, Zhiqiang Tian, Lin Wang, Shaoyi Du
**arXiv:** [arxiv.org/abs/2612.37025](https://arxiv.org/abs/2612.37025)
**Summary:** R² registers partially overlapping point clouds by predicting shared canonical coordinates, matching points in that space, and recovering the rigid transform with a closed-form solver. It achieved competitive results on 3DMatch and 3DLoMatch without point-level correspondence labels or RANSAC at inference.

---

### 10. PhysBarrier-WM: Division-Free Polytope Control Barriers, Stateless Antithetic Dithering, and Structure-Preserving Online World Models
**Authors:** Lngel Kyo
**arXiv:** [arxiv.org/abs/2612.41052](https://arxiv.org/abs/2612.41052)
**Summary:** PhysBarrier-WM combines low-bit dithering, a fast GPU safety filter, and an online model of contact dynamics for robot control. The authors report 82.3% safe success on held-out ManiSkill3 tasks and show the filter can be applied to frozen diffusion and flow-matching policies without retraining.

---

### 11. NeMo Guardrails: A Toolkit for Controllable and Safe LLM Applications with Programmable Rails
**Authors:** Traian Rebedea, Razvan Dinu, Makesh Sreedhar, Christopher Parisien, Jonathan Cohen
**arXiv:** [arxiv.org/abs/2310.10501](https://arxiv.org/abs/2310.10501)
**Summary:** NeMo Guardrails adds programmable rules for topics, outputs, and dialogue flow to LLM applications without baking the rules into any one model. The initial experiments show how the same runtime can apply these rules across multiple model providers.

---

### 12. B2B-Parts-Rec: A Novel Dataset to Study Business-to-Business Recommendation Problems
**Authors:** Francesca Stefano, Francesco Zanichelli, Dietmar Jannach
**arXiv:** [arxiv.org/abs/2612.36801](https://arxiv.org/abs/2612.36801)
**Summary:** B2B-Parts-Rec contains 24,512 industrial orders and 285,919 order lines and provides evaluation protocols suited to repeat purchasing. A hybrid recommender that uses machine compatibility and purchase recency improved performance over the sequential baselines tested.

---

### 13. CDLM-Solver: Continuous Diffusion Language Models Can Generate One Thousand Tokens in 16 Steps
**Authors:** Mingzhi Zhang, Weijian Luo, Tianyang Hu, Jun S. Liu
**arXiv:** [arxiv.org/abs/2612.41338](https://arxiv.org/abs/2612.41338)
**Summary:** CDLM-Solver is a training-free sampler that strengthens dependencies between positions as a diffusion language model denoises a passage. It generated 1,024-token passages in 16 model evaluations on LangFlow-OpenWebText, running 45 times faster than the model's 1,024-step sampler while more than halving generative perplexity.

---

### 14. HyLin: Modality-Aware Hybrid Attention for Efficient Long-Context Vision-Language Models
**Authors:** Xuerui Qiu, FangZhi Zhong, Shaowei Gu, Jianing Liu, JiaKui Hu, Jiabo Tong, Anjie Hu, Yitong Duan, Bo XU, Guoqi Li
**arXiv:** [arxiv.org/abs/2612.41283](https://arxiv.org/abs/2612.41283)
**Summary:** HyLin routes visual queries through linear attention while retaining exact attention over text and leaving sensitive layers unchanged. At 64K tokens, HyLin-7B reported 2.1× faster prefill, 3.6× faster decoding, and 3.4× lower memory use while staying close to its full-attention teacher on many benchmarks.

---

### 15. DuetQ: Jointly Optimizing Codebooks and Assignments for Low-Bit Post-Training Quantization
**Authors:** Zhexuan Gu, Zonglin Yang, Guan Wang, Yancheng Yuan
**arXiv:** [arxiv.org/abs/2612.41241](https://arxiv.org/abs/2612.41241)
**Summary:** DuetQ jointly optimizes quantization codebooks and weight assignments by separating continuous reconstruction from discrete quantization. Across language models from 1B to 14B parameters it improved perplexity and average zero-shot accuracy over competing baselines, and it preserved image fidelity better under 4-bit diffusion-transformer quantization.

---

### 16. Good Readers Can Be Poor Writers: KV Cache Reuse in Looped Language Models
**Authors:** Mengqi Li, Xiao Li
**arXiv:** [arxiv.org/abs/2612.41143](https://arxiv.org/abs/2612.41143)
**Summary:** Experiments on frozen looped language models show that a policy can read a fixed KV cache well yet perform poorly when it must build that cache itself. An implementation in vLLM nearly tripled prefill speed and cut cache use from 72 to 24 GiB at 12 passes for its read-only terminal-reuse scheme.

---

### 17. One Native MLLM to Unify Streaming Spatial Reasoning and Reconstruction
**Authors:** Yiran Guan, Cheng Wang, Yuhan Liu, Pei Fu, Zhenbo Luo, Jian Luan, Dingkang Liang, Xiang Bai
**arXiv:** [arxiv.org/abs/2612.41456](https://arxiv.org/abs/2612.41456)
**Summary:** Uspace predicts dense depth and camera pose while answering spatial questions in a single pass over incoming video, without calling an external reconstruction model. The 4B model matched CUT3R on Co3Dv2 pose, scored 74.2 on VSI-Bench, and processed frames in about 33 ms each on one GPU.

---

### 18. StreamFork: Ultra-Fast Parallel Streaming Video Reasoning
**Authors:** You Qin, Bobo Li, Roger Zimmermann, Hao Fei
**arXiv:** [arxiv.org/abs/2612.41453](https://arxiv.org/abs/2612.41453)
**Summary:** StreamFork uses a lightweight monitor to decide when to call a frozen video responder and shares one encoding of incoming frames across concurrent requests. In its experiments it used 41.4% to 99.4% fewer responder calls, and shared encoding sped up monitoring by 8.36× with 16 concurrent requests.

---

### 19. CoLES: A Continual Learning Evaluation Suite for Forgetting and Plasticity in LLM Post-Training
**Authors:** Peng Mi, Zhaoqing Wang, Enneng Yang, Li Shen, Tongliang Liu
**arXiv:** [arxiv.org/abs/2612.40958](https://arxiv.org/abs/2612.40958)
**Summary:** CoLES evaluates learning and forgetting after sequential post-training using six tasks and 520,000 curated examples. Across four models, shared LoRA learned less and forgot more than full fine-tuning, and changes in answer format could look like forgetting even when the capability persisted.

---

### 20. EvolvingResearch Benchmark: How Well Do Deep Research Agents Adapt to Evolving User Requirements?
**Authors:** Xiangjin Hu, Shaoxiong Yang, Yibo Fan, Jun Xu, Mengshu Sun, Xingyu Lu, Wen Zhang, Huajun Chen, Jun Zhou
**arXiv:** [arxiv.org/abs/2612.41016](https://arxiv.org/abs/2612.41016)
**Summary:** EvolvingResearch tests how deep research agents handle changing requirements across 150 tasks and 543 annotated turns. Five frontier models showed uneven adaptation, with scope compliance especially weak after direction changes and some previously satisfied requirements later going unmet.
