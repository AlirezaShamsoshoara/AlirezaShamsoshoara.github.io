---
title: "Daily AI Papers — January 01, 2027"
date: 2027-01-01
permalink: /blog/ai-papers/2027/01/daily-ai-papers-01-01/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - robotics
  - agent-evaluation
  - video-generation
---

### 1. DreamOne: Video-Only Dreaming Enables Self-Improving Unified World-Action Models
**Authors:** Zhang, Junyu, Zhang, Mingtong, Dong, Runpei, He, Xialin, Zhu, Edison, Zhou, Yuchen, Gupta, Saurabh, Liu, C. Karen, Shah, Dhruv, Zhang, Huan, Mao, Jiayuan
**arXiv:** [arxiv.org/abs/2612.51192](https://arxiv.org/abs/2612.51192)
**Summary:** DreamOne generates imagined videos of unseen robot tasks, uses a video-understanding model to select successful rollouts, and fine-tunes on those videos without new action labels or physical interaction. The authors report improved generalization on simulated and physical Franka manipulation tasks, with further gains from repeated adaptation.

---

### 2. webProgramBench: Can Coding Agents Reconstruct Live Applications from Scratch via Black-Box Interaction?
**Authors:** Zhang, Xuanwang, Han, Yuteng, Liu, Xinyu, Zhu, Junze, Peng, Kaiyuan, Zhang, Yumeng, Meng, Kunze, Chen, Yanquan, Pei, Mingyu, Ma, Zheng, Lu, Lewei, Wu, Zhen, Dai, Xinyu
**arXiv:** [arxiv.org/abs/2612.44359](https://arxiv.org/abs/2612.44359)
**Summary:** webProgramBench asks coding agents to reconstruct 40 reference applications from black-box interaction and grades their implementations with executable tests spanning the interface, service, and persistence layers. Across five leading models, none reached the 95% test pass threshold on any application.

---

### 3. It Takes Two: Learning from Replayed Robot Failures via Proactive and Reactive Takeovers
**Authors:** Wo, Zengyi, Cao, Yukang, Zhang, Shiyu, Lou, Zeyu, Yuan, Chengjing, Tan, Wende, Cui, ZY, Yang, Jingkang, Yang, Shiqi, Wang, Liang, Si, Chenyang
**arXiv:** [arxiv.org/abs/2612.51119](https://arxiv.org/abs/2612.51119)
**Summary:** RoboITT replays failed robot trials and adds corrections before errors to teach prevention and at error onset to teach recovery. Across five physical tasks, average success rose from 14% before post-training to 84% after two rounds.

---

### 4. Reflex-RUA: Fast and Cost-Effective Robot Use Agents via Co-Evolved Wrappers and Mixture-of-Policies
**Authors:** Lin, Weifeng, Wu, Xuecheng, Yan, Ruiqi, Ni, Chaojun, Hou, Haotian, Zhao, Ganlong, Zhang, Yuning, Liu, Yufei, Li, Hao, Lin, Huangxuan, Tian, Xuanyao, Huang, Yitao, Huang, Siyuan, Liu, Jianbo, Wang, Xiaogang, Li, Hongsheng
**arXiv:** [arxiv.org/abs/2612.47935](https://arxiv.org/abs/2612.47935)
**Summary:** Reflex-RUA routes routine manipulation to a fast action policy and invokes a slower vision-language model for difficult or failed steps. On RoboDojo, its Turbo mode achieved 80.1% success while using 31.9% less API spend than HexaShell.

---

### 5. Dropout Forcing: Unbiased Historical Regularization for Minute-Scale Video Generation
**Authors:** Zhou, Zanwei, Zhang, Yizhen, Wang, Xijun, Shu, Xiaobo, Chen, Ziheng, Xu, Yuchi, Su, Wenbo, Shen, Wei, Zheng, Bo
**arXiv:** [arxiv.org/abs/2612.49296](https://arxiv.org/abs/2612.49296)
**Summary:** Dropout Forcing randomly drops historical attention values during training without removing their keys from the softmax, making video generators less dependent on imperfect history. Tests across three methods reported better quality and temporal stability at 60 and 240 seconds, with 11.1% lower per-chunk inference latency.

---

### 6. CineLong: Consistent Long-Horizon Multi-Shot Audio-Visual Generation
**Authors:** Cai, Minghong, Yang, Zhenhao, Ding, Kaixin, Fu, Xiao, Sun, Peiwen, Jiang, Yilei, Ai, Yuang, You, Jiadi, Xiong, Xuyuan, Liu, Kaiqi, Yu, Chuang, Yue, Xiangyu
**arXiv:** [arxiv.org/abs/2612.48799](https://arxiv.org/abs/2612.48799)
**Summary:** CineLong pairs a roughly 709,000-video dataset with a generation system that recalls characters, voices, and scenes while tracking ongoing actions and speech. On CineLong-Bench, it outperformed baselines on identity and background recall, audio continuity across chunks, and script adherence.

---

### 7. PAMPA: Photos And Multilingual Polygon Annotations
**Authors:** Flandre, Noé Y., Aniraj, Ananthu, Interdonato, Roberto, de Turckheim, Hugo Riffaud, Beery, Sara, Lobry, Sylvain, Marcos, Diego
**arXiv:** [arxiv.org/abs/2612.48898](https://arxiv.org/abs/2612.48898)
**Summary:** PAMPA releases about 118 million geolocated texts, combining multilingual descriptions tied to OpenStreetMap polygons with captions for geotagged photos. In spatially held-out tests, the texts improved habitat and land-cover prediction over baselines that ignored them in most settings tested.

---

### 8. DofiAvatar: Towards Cost-Efficient and Deployable Real-Time Avatar Generation
**Authors:** Zhang, Xulu, Li, Yuanhang, Zhang, Taiheng, Luo, Shujie, Zhang, Huaxin, Shao, Yizhen, Chen, Min, Wang, Longtao, Yu, Junze, Zhang, Han
**arXiv:** [arxiv.org/abs/2612.47762](https://arxiv.org/abs/2612.47762)
**Summary:** DofiAvatar uses a 14B model for offline animation and a distilled 5B model for real-time streaming, with support for audio-driven animation and text-guided motion. The authors report 24 fps at 832×480 on one Ascend 910B4 and an estimated cost of $0.005 per generated minute.

---

### 9. Compiling Omni-Modality via Unified Programmatic Representation
**Authors:** Li, Yanlin, Lin, Hongzhan, Luo, Meng, Lee, Mong-Li, Hsu, Wynne
**arXiv:** [arxiv.org/abs/2612.48314](https://arxiv.org/abs/2612.48314)
**Summary:** UniPR uses an executable program to represent shared facts, entities, and events, then renders them into different modalities without additional training. The authors report that it better preserves content across modalities and turns than existing unified models while matching dedicated-generator systems on semantic quality.

---

### 10. Paidex: Dense Interaction Caption is All You Need
**Authors:** Primotion Team, Liang, Shiyi, Meng, Xinpan, Lin, Tong, He, Haisen, Bai, Yifan, Liu, Zihao, Lang, Siyi, Mao, Yiming, Kang, Zhijie, Zhang, Chi, Huang, Chunsen, Zhang, Hanqi, Zhang, Gangcheng, Chang, Xinyuan, Ma, Zhiheng
**arXiv:** [arxiv.org/abs/2612.44304](https://arxiv.org/abs/2612.44304)
**Summary:** Paidex pretrains a vision-language-action model on about 200,000 hours of egocentric demonstrations with captions that describe each hand’s actions and targets. With 10 demonstrations per task it averaged 28.3% success across six physical tasks, rising to 66.7% after a larger demonstration budget and reinforcement learning.

---

### 11. Harvesting SWE Benchmarks from Wild Vibe Coding Sessions
**Authors:** Lu, Ao, Zeng, Yuanhao, Lan, Shaocheng, Xu, Sijie, Bao, Jiacheng, Yan, Kuang, Lin, Heng, Ren, Kan
**arXiv:** [arxiv.org/abs/2611.02440](https://arxiv.org/abs/2611.02440)
**Summary:** SessionFarmer aligns coding conversations with commit histories to extract self-contained engineering tasks and verifies them with calibrated tests and code-quality rubrics. The strongest of 12 model and harness configurations reached 39.3% Pass@1 on CropChat, which contains 242 tasks from 61 public repositories.

---

### 12. Force-guided flow matching unlocks transition-state kinetics for heterogeneous catalyst discovery
**Authors:** Li, Wentao, Chen, Honghao, Qiu, Jiangjie, Wang, Zemeng, Li, Yijun, Zhao, Leyi, Wang, Xiaonan
**arXiv:** [arxiv.org/abs/2612.48191](https://arxiv.org/abs/2612.48191)
**Summary:** CatPass uses an interatomic potential to guide a flow-matching model as it predicts transition-state pathways for heterogeneous catalysts. The authors report a 0.070 eV median barrier error across four out-of-distribution domains and about 100 ms throughput for the model.

---

### 13. Weight-Space Programming as Compilation
**Authors:** Bahloul, Ahmed
**arXiv:** [arxiv.org/abs/2612.46094](https://arxiv.org/abs/2612.46094)
**Summary:** The authors present an open-source compiler that converts readable Python logic into PyTorch weights without gradient descent or an LLM writing individual weights. It averaged 0.962 on eight WeightBench tasks without forward passes and produced formally verified looped Transformers for algorithms such as A* search.

---

### 14. The Data Foundations of Multimodal Intelligence: Part 2 Constructing Speech, Audio-Visual, and Embodied Data for Pretraining and Mid-training
**Authors:** Yin, Di, Lu, Junru, Dai, Xinyi, Qiao, Lingfeng, Xi, Yunjia, Zhang, Qinglong, Liu, Yun, Cao, Haoyu, Chen, Zhijun
**arXiv:** [arxiv.org/abs/2612.47699](https://arxiv.org/abs/2612.47699)
**Summary:** This survey catalogs 287 resource entries across speech, audio-visual, and embodied datasets, examining what each sample keeps, what the model predicts, and how predictions are checked. It traces shared recordings and annotations to explain why new labels alone do not eliminate overlap with evaluation data.

---

### 15. Rethinking Scene Graphs in the Foundation Model Era: From Visual Relations to World-State Abstractions
**Authors:** Wu, Shengqiong, Yang, Michael Ying, Chen, Long, Dai, Angela, Krishna, Ranjay, Fei, Hao
**arXiv:** [arxiv.org/abs/2612.41457](https://arxiv.org/abs/2612.41457)
**Summary:** This survey examines when explicit scene graphs retain enough information for retrieval, reasoning, generation, or action. Controlled studies show benefits for several tasks, but in the few graph-only comparisons, models performed worse without access to the raw inputs.

---

### 16. CIPS: Correct-Incorrect Prefix Score as a Baseline for RL with Verifiable Rewards
**Authors:** Weers, Alexander, Rueckert, Daniel, Menten, Martin J.
**arXiv:** [arxiv.org/abs/2612.36549](https://arxiv.org/abs/2612.36549)
**Summary:** CIPS estimates reasoning progress by comparing the likelihoods of correct and plausible incorrect answers at each point in a rollout, without a learned reward model or extra rollouts. The authors report that it consistently beat outcome-only training across the tested settings and matched the final performance of Dr. GRPO in about 25% less training time.

---

### 17. In Search of Lost Consistency in Dataset Distillation
**Authors:** Duan, Dingcheng, Liu, Haoyang, Zhou, Weichen, Zhu, Kaijie, Xia, Yilin, Vasconcelos, Nuno, Li, Yijiang
**arXiv:** [arxiv.org/abs/2612.43762](https://arxiv.org/abs/2612.43762)
**Summary:** DataDistillBed compares 13 dataset distillation methods on whether synthetic data preserve rankings from the full dataset. Distilled sets ranked hyperparameters more faithfully than architectures, and a two-stage search matched the strongest full-data baselines at about half the simulated search cost.

---

### 18. When Offline Evaluation Picks the Wrong In-Context Agent
**Authors:** Arryanto, Bahiskara Ananda
**arXiv:** [arxiv.org/abs/2612.45616](https://arxiv.org/abs/2612.45616)
**Summary:** The authors show how evaluating agents on fixed histories can favor systems that interpret existing evidence but fail to collect useful evidence themselves. In one BoxingGym environment, the offline-selected model made 1.7 times the error of the online-selected model across 300 new tasks, although other tested settings showed little or no gap.

---

### 19. CausalMix: Benchmarking Hybrid Causal Discovery with Language Models
**Authors:** Chen, Yuen, Sundaram, Hari, Zhao, Han
**arXiv:** [arxiv.org/abs/2612.47348](https://arxiv.org/abs/2612.47348)
**Summary:** CausalMix varies semantic descriptions and numerical samples independently to test how seven language models recover causal structure across 31 graphs. Adding numerical samples improved the strongest model’s mean directed-edge F1 from 53.32% to 62.63%, but performance dropped sharply on large graphs.

---

### 20. Image Generation Is Not Pixel Reconstruction
**Authors:** Ng, Kam Woh, Hew, Zhong Ken, Chan, Chee Seng
**arXiv:** [arxiv.org/abs/2612.49053](https://arxiv.org/abs/2612.49053)
**Summary:** GiR trains a prior over compact scene representations and lets a separate stochastic renderer fill in fine details in one pass. On ImageNet-256, a coarse 4×4 grid gave the best end-to-end FID among the tested grids, with GiR-B reaching 2.31 FID at about one-fifth the FLOPs of an SD-VAE decoding pass alone.
