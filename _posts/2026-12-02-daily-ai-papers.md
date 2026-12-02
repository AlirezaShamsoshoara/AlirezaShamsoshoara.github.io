---
title: "Daily AI Papers — December 02, 2026"
date: 2026-12-02
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-02/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - agent-harnesses
  - world-models
  - reinforcement-learning
---

### 1. Freehand: The Bitter Lesson Comes to Agent Harnesses
**Authors:** Zezi Zeng, Yuke Zhao, Muzhao Tian, Yifan Yang, Qi Dai, Bei Liu, Kai Qiu, Bohan Zhuang, Jihua Zhu, Chong Luo
**arXiv:** [arxiv.org/abs/2612.02442](https://arxiv.org/abs/2612.02442)
**Summary:** Freehand gives frontier agents a shell, self-managed memory, and a resource meter while removing preset workflows, tool decisions, and compaction policies. Across five domains and three frontier model families, it reports outperforming first-party harnesses in all 11 settings by 5.1 points on average at 49% lower cost, although first-party harnesses remain stronger for lower-tier models.

---

### 2. Video Models as Generative Renderers: Foundations, Interfaces, Systems, and Beyond
**Authors:** Xinye Li, Liuzhou Zhang, Te Sun, Shipeng Luo, Lingshuai Lin, Yijie Jin, Zirui Lang, Guian Fang, Haoqin Hong, Xuyang Liu, Yuxuan Tian, Chaoran Feng, Yue Su, Enjun Du, Shihong Huang, Yuzhe Chen, Jiarui Chen, Jiaxin Fang, Kexu Cheng, Hanqing Wang, Xiangnan Wu, Jingwen Wu, Haojing Chen, Ye Huang, Zhenhao Zhang, Siyuan Li, Dengpeng Wu, Haodong Chen, Disen Lan, Yuanlei Wang, Tinghe Zhang, Wulin Xie, Shu Wu, Yan Huang, Yanbiao Ma, Shaofeng Zhang, Yuchao Gu, Kevin Qinghong Lin, Zhijie Deng, Fangqiang Ding, Linfeng Zhang, Wai Lam
**arXiv:** [arxiv.org/abs/2612.02428](https://arxiv.org/abs/2612.02428)
**Summary:** This survey frames video models as generative renderers that preserve externally specified scene structure while supplying remaining visual detail, organizing inputs from text prompts to streamed programmatic state. Synthesizing more than 340 works and comparing 72 representative systems, it examines conditioning interfaces, proxy interpretation, training, streaming, and adherence evaluation.

---

### 3. EnvOpt: Closed-Loop Environment Optimization for Agent Post-Training
**Authors:** Zisu Huang, Zicong Zhang, Jingwen Xu, Rui Wang, Yifan Yang, Muzhao Tian, Xuemei Gao, Qi Dai, Bei Liu, Kai Qiu, Dongdong Chen, Xiaoqing Zheng, Chong Luo
**arXiv:** [arxiv.org/abs/2611.41901](https://arxiv.org/abs/2611.41901)
**Summary:** EnvOpt connects recurring agent behaviors to traceable training targets, faithfully constructed executable environments, and accumulated feedback in a closed-loop post-training process. Experiments on τ^2-Bench, BFCL-v4, and AppWorld report substantial target-model improvements, while a vanilla environment-generating agent shows no consistent improvement trend.

---

### 4. EvalOpt: Evolving Evaluators for Open-Ended Tasks with Human Feedback
**Authors:** Muzhao Tian, Anzhe Cheng, Zezi Zeng, Yifan Yang, Yan Li, Xin Gao, Zisu Huang, Jingwen Xu, Mingxi Cheng, Bei Liu, Kai Qiu, Qi Dai, Dong Chen, Yue Dong, Xiaoqing Zheng, Chong Luo
**arXiv:** [arxiv.org/abs/2612.02431](https://arxiv.org/abs/2612.02431)
**Summary:** EvalOpt evolves open-ended evaluators from human preferences without updating base-model weights, combining disagreement-based feedback selection with depth-first evaluator revision. Across 19 domains, it reaches 69.6% held-out decisive-pair accuracy, exceeding the initial evaluator by 8.0 percentage points and GEPA by 5.5 points under matched budgets.

---

### 5. Sage-Med-Harness: Scaling Medical Agents with a Co-Evolving Component Ecosystem
**Authors:** Jiashi Lin, Jianghan Shen, Chenyu Wang, Jie Huang, Yiling Zhou, Junzhi Ning, Lu Lu, Mouxiao Bian, Yun Zhong, Shaocong Wei, Min Cen, Jiawei Chen, Ye Du, Sida Song, Huihui Xu, Tianbin Li, Diping Song, Jin Ye, Weiqian Zhao, Wei Li, Cheng Tang, Qiujuan Yan, Jinru Ding, Kangkun Mao, Zheng Yuan, Rongzhao Zhang, Fang Yan, Minghui Zhang, Ming Hu, Junjun He, Na Zou, Jie Xu, Yirong Chen, Ziyan Huang
**arXiv:** [arxiv.org/abs/2612.02356](https://arxiv.org/abs/2612.02356)
**Summary:** Sage-Med-Harness assembles task-specific medical agents from an audited ecosystem of more than 10,000 components, using a relation graph and independent trial-run evaluation to refine reusable configurations. Across five biomedical case studies, it reports 85.8% versus 76.0% Macro-F1 on viral taxonomy and 0.930 intraclass correlation with pathologists for PD-L1 whole-slide scoring.

---

### 6. Sage-Interaction, an Omni Interaction Model with Agentic Task Delegation
**Authors:** Luxin Xu, Zhiqiu Zhang, Song Dai, Futing Wang, Yingpeng Ma, Yun Luo, Yansong Shi, Haodi Lei, Changlian Ma, Yuhan Zhu, Xuyang Hu, Yang Yang, Qi Zhang, Yafu Li, Tong Zhu, Limin Wang, Yu Cheng
**arXiv:** [arxiv.org/abs/2612.02084](https://arxiv.org/abs/2612.02084)
**Summary:** Sage-Interaction combines full-duplex multimodal conversation with asynchronous delegation so a frontend can keep talking while a backend completes longer tasks. It reports an 80.73 aggregate score on FD-Bench V1.5 with 1.29-second turn-taking latency, alongside strong streaming-video performance and 1.02-second time-to-speech latency on agentic delegation tasks.

---

### 7. VideoRSI: Verifiable Self-Improvement for Code-to-Video Generation
**Authors:** Cheng Chen, Yi Tan, Tianrun Chen, Qi Guo, Xinyao Liao, Deyi Ji, Qi Zhu, Lanyun Zhu, Keyu Wen, Zhenshan Tan, Guosheng Lin, Fayao Liu
**arXiv:** [arxiv.org/abs/2611.38151](https://arxiv.org/abs/2611.38151)
**Summary:** VideoRSI verifies code-to-video scene programs through a unified 4D object-and-camera state, checking spatiotemporal constraints that can be missed by judges viewing 2D frames. Verified self-generated trajectories drive rejection-sampling fine-tuning and verifier-gated harness evolution, improving a Qwen3.8-27B director toward frontier closed-source performance.

---

### 8. CohereWorld: Reinforcing Spatial and Long-Horizon Consistency in Interactive World Models
**Authors:** Junyuan Xiao, Yawen Shao, Siyu Ren, Xin Zhou, Jingqi Tian, Cheng Chen, Kepan Nan, Chen Zhao, Zhennan Chen, Zhehan Kan, Yanlin Liu, FengJiao Chen, Xuezhi Cao, Wenming Yang, Dingkang Liang
**arXiv:** [arxiv.org/abs/2612.02452](https://arxiv.org/abs/2612.02452)
**Summary:** CohereWorld post-trains interactive video world models with cross-action branch consistency and pose-matched loop-revisit rewards that combine semantic and geometric feedback. Stagewise training and the accompanying CohereBench and CohereData yield leading reported cross-action and loop consistency, with no reward optimization at inference.

---

### 9. LIFE-VLR: Revisiting Formation, Evolution, and Readout in Visual Latent Reasoning
**Authors:** Hangui Lin, Yan Shu, Zequn Yang, Xuanming Shang, Yuhang Han, Wenbin Duan, Teng Long
**arXiv:** [arxiv.org/abs/2611.39353](https://arxiv.org/abs/2611.39353)
**Summary:** LIFE-VLR studies how visual latent states are formed, evolve, and are read out, finding advantages from earlier visually aligned layers and a bottleneck in extracting task information. A unified training procedure improves accuracy in 51 of 54 comparisons across nine benchmarks, two frameworks, and three backbones, with gains up to 17.35 percentage points that persist after reinforcement learning.

---

### 10. LeanWAM: Lean Imagination for Efficient World Action Model Training
**Authors:** Ruonan Yu, Junyi Hu, Zigeng Chen, Zhenxiong Tan, Heshuai Li, Weihao Yu, Songhua Liu, Xinchao Wang
**arXiv:** [arxiv.org/abs/2612.02077](https://arxiv.org/abs/2612.02077)
**Summary:** LeanWAM uses boundary-anchored sparse depth routing so future-video tokens can attend to refined observation representations without being updated at every backbone layer. Across three action-future coupling schemes and simulated and real robotic tasks, it preserves future-prediction supervision while reporting up to a 2.04x training-compute reduction and improved task success.

---

### 11. MemJev: Training Jev for Hierarchical Action Policy with Recurrent Visual Memory
**Authors:** Jangho Park, Beomsu Kim, Gihyun Kwon, Jong Chul Ye
**arXiv:** [arxiv.org/abs/2611.35688](https://arxiv.org/abs/2611.35688)
**Summary:** MemJev stores visual history in a fixed-size recurrent state and queries temporary copies to select subgoals and objects for a frozen low-level action policy. Across 16 RoboMME tasks, it reports 57.3% mean success versus 33.8% for Qwen-VL subgoals and 42.5% for MemER, with a median 158-millisecond decision latency and bounded history storage.

---

### 12. DominoPlanner: Making Physical Dynamics Programmable in Video Generation
**Authors:** Jinfa Huang, Yusheng Xie, Yipeng Gao, Junzhe Sun, Tianyi Xiong, Chenxi Liu, Tan Wang, Quanzeng You, Mubarak Shah, Ali Thabet, Jiebo Luo
**arXiv:** [arxiv.org/abs/2612.02403](https://arxiv.org/abs/2612.02403)
**Summary:** DominoPlanner learns executable code-tool plans for physical interactions, while PhyHarness verifies events and routes numerical, structural, and appearance controls into frozen video generators. Training on 100,000 verified trajectories with supervised fine-tuning and reinforcement learning improves physics benchmarks and causal consistency on the new DominoChainBench.

---

### 13. Zero-Data On-Policy Self-Evolution of Large Language Models
**Authors:** Jiashuo Sun, Xueqiang Xu, Hao Zhang, Chengsong Huang, Shaokun Zhang, Yixuan Xie, Heng Wang, Pengcheng Jiang, Tao Feng, Jiaxuan You, Jiaxin Huang, Shaowen Wang, Jiawei Han
**arXiv:** [arxiv.org/abs/2612.00577](https://arxiv.org/abs/2612.00577)
**Summary:** On-Policy Self-Evolution generates problem-and-hint pairs without external training data, rewarding hints that expose useful teacher-student divergence while preserving the model's majority answer. Across three model families and four competition-math benchmarks, one round improves average accuracy by 1.5 to 3.3 points, and Qwen3-4B rises from 55.7% to 62.6% after three rounds.

---

### 14. DOMINO: A Cause-and-Effect-Aware Graph-based Agent and Real-World Benchmark for Physically Plausible Multi-Turn Image Editing
**Authors:** Jeahun Sung, Seungho Choi, Taekyung Kim, Jihyong Oh
**arXiv:** [arxiv.org/abs/2611.39488](https://arxiv.org/abs/2611.39488)
**Summary:** DOMINO is a training-free multi-turn image-editing agent that uses a physical scene graph, consequence planning, plan review, and spatial attention guidance for a frozen editor. Its DOMINO-Bench contains 151 real-world editing sequences with photographed outcomes to assess physical consequences and state continuity across successive edits.

---

### 15. ReWorldBench: Evaluating Code-Based Reconstruction and Editing of Realistic 3D Scenes
**Authors:** Ruibing Wang, Congyue Zhou, Zhen Fang, Xinge Peng, Yongxuan Lv, Haodong Li, Guohui Zhang, Xiaoxiao Ma, Lin Chen, Jie Huang, Feng Zhao
**arXiv:** [arxiv.org/abs/2611.36206](https://arxiv.org/abs/2611.36206)
**Summary:** ReWorldBench evaluates image-conditioned reconstruction, asset-constrained layout, and instruction-guided editing of code-generated 3D scenes through 200 task instances built from 50 scenes and 2,350 assets. Tests of eight frontier coding agents reveal that executable programs do not reliably imply visually faithful, physically plausible, or controllable scenes.

---

### 16. DiffRAC: Repetitive Action Counting with Video Diffusion Motion Priors
**Authors:** Junyuan Xiao, Guangmo Yi, Jingqi Tian, Cheng Chen, Lionel Z. Wang, Wenming Yang, Xinjie Li
**arXiv:** [arxiv.org/abs/2611.41907](https://arxiv.org/abs/2611.41907)
**Summary:** DiffRAC uses attention-derived motion relations from a LoRA-adapted, frozen Wan video diffusion transformer to infer repetition periods and integrate local action-counting rates. It reports 74.3% off-by-one accuracy on RepCount-A and 87.6% on UCFRep, with cross-dataset transfer reaching 82.4% on UCFRep and 73.9% on Countix when trained only on RepCount-A.

---

### 17. LegoReview: Scaling Code Review Data with Verification from Pull Request Histories
**Authors:** Ruoyu Wang, Jierun Chen, Yuxin Jiang, Chaofan Tao, Shaowei Wang, Sidi Yang, Conghao Xiong, Yiming Du, Tiezheng Yu, Kim-Hui Yap, Lifeng Shang, Xiao-Hui Li, Haoli Bai
**arXiv:** [arxiv.org/abs/2612.00862](https://arxiv.org/abs/2612.00862)
**Summary:** LegoReview turns merged pull-request discussions and revisions into implicit verification signals, producing 168,000 review tasks and 60,000 verified trajectories from 556,000 pull requests. Fine-tuning raises Qwen3.5-35B-A3B-Base review F1 from 5.7 to 56.1, and joint review-and-coding training also improves DeepSWE and SWE-bench Pro V2 Hard scores.

---

### 18. Self-Context: Graph-Based Context Self-Management for Long-Horizon Agents
**Authors:** Ziheng Wang, Chengyi Yang, Renxu Bao, Zhishang Xiang, Chengsong Huang, Wenhao Li, Junnan Zhu, Delai Qiu, Yining Wang, Shengping Liu, Jinsong Su
**arXiv:** [arxiv.org/abs/2612.01681](https://arxiv.org/abs/2612.01681)
**Summary:** Self-Context gives long-horizon agents an editable exploration graph plus reversible history folding and unfolding, separating structured findings from recoverable interaction details. Experiments on three agent tasks report improved performance and interaction efficiency by preserving useful evidence and reducing context noise.

---

### 19. VaRL: Value-assisted Reinforcement Learning for Diffusion Post-Training
**Authors:** Hanzhong Guo, Jie Wu, Shen Nie, Zilyu Ye, Jiahang Cao, Zhe Zhang, Qinghao Ye, Jie Liu, Yu Gao, Xionghui Wang, Jean Ponce, Yizhou Yu
**arXiv:** [arxiv.org/abs/2611.40610](https://arxiv.org/abs/2611.40610)
**Summary:** VaRL learns a differentiable endpoint approximation of recent full denoising rollouts, then updates a diffusion policy through a short local path anchored to those trajectories. It reports 0.4229 HPSv2.1 and 78.58 GenEval on FLUX.1-dev, improved aesthetic and motion results on Wanx-T2V-14B, and competitive four- and eight-step generators from teacher-student weight averaging.

---

### 20. Visual In-Context Reinforcement Learning with General-Purpose Pretrained Regressors
**Authors:** Heng-Zhuang Li, Zhen Xu, Hao-Run Cai, Si-Yang Liu, Jun-Peng Jiang, Han-Jia Ye
**arXiv:** [arxiv.org/abs/2612.01153](https://arxiv.org/abs/2612.01153)
**Summary:** Visual In-context Monte Carlo reinforcement learning conditions a general-purpose pretrained regressor on completed-episode returns to learn visual policies without per-task training or a domain-specific teacher. VIMC-Pro curates diverse, informative transitions using visual-similarity groups and prediction bias, improving performance across visual tasks while avoiding repetitive observations crowding the context buffer.
