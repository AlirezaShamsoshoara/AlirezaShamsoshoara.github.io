---
title: "Daily AI Papers — December 16, 2026"
date: 2026-12-16
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-16/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - multimodal-ai
  - world-models
  - robot-learning
---

### 1. 360°-JEPA: Latent Prediction Is All You Need
**Authors:** Yao Zhang, Shijie Lian, Bin Yu, Haishan Liu, Changti Wu, Hang Phung, Zheng Hu, Ruoqi Yang, Tao Luo, Kai Hu, Yichao Du, Zhirui Zhang, Zhaoyang Zeng, Yu Wu, Kai Chen
**arXiv:** [arxiv.org/abs/2612.22573](https://arxiv.org/abs/2612.22573)
**Summary:** 360°-JEPA trains pretrained vision encoders on unlabeled panoramas by matching teacher representations along the same physical rays as the camera rotates. The authors report gains in rotated segmentation on 15 of 16 backbones, with no added inference cost.

---

### 2. Just-in-Time Worlds: An Agentic World Model That Grows Where You Go
**Authors:** Canyu Zhao, Xunzhi Xiang, Zhu Yu, Wenbo Hu, Kunhao Liu, Hao Chen, Mingyu Liu, Weijie Wang, Hua Geng, Duochao Shi, Liyang Li, Ying Shan, Chunhua Shen
**arXiv:** [arxiv.org/abs/2612.22951](https://arxiv.org/abs/2612.22951)
**Summary:** JiT-World uses coding agents to place objects and program behavior on demand, then projects those objects into 2D boxes that guide a streaming video model. Retrieving earlier clips by camera pose helps the system maintain a continuously explorable world where objects and characters can keep changing off-screen.

---

### 3. AV-DuplexBench: Benchmarking Interaction Dynamics in Full-Duplex Audio-Visual Dialogue
**Authors:** Yijing Chen, Shaojie Zhang, Kaipeng Huang, Wenhui Tan, Ruoceng Zhang, Xin Cheng, Kaisi Guan, Pei Fu, Jian Luan, Ruihua Song
**arXiv:** [arxiv.org/abs/2612.11004](https://arxiv.org/abs/2612.11004)
**Summary:** AV-DuplexBench uses 845 audio-video clips across nine tasks to test whether an assistant changes or maintains its behavior in response to audio or visual cues, both while speaking and while silent. The authors find that existing systems struggle particularly with visual cues while speaking and with balancing timely changes against unnecessary interruptions.

---

### 4. InnovatorVL-v2: A Multimodal Large Language Model for Scientific Discovery and Industry
**Authors:** Tianle Niu, Junjie Chen, Yuhang Han, Qinming Zhou, Delin Mao, Haocong He, Xi Fang, Qingyan Wei, Duo Xu, Kang An, Chenxu Du, Siheng Chen, Qibing Ren, Weinan E, Linfeng Zhang, Linfeng Zhang
**arXiv:** [arxiv.org/abs/2612.21257](https://arxiv.org/abs/2612.21257)
**Summary:** InnovatorVL-v2 adapts Qwen3.5-9B with curated public multimodal data, instructions synthesized from model failures, and reinforcement learning that assigns token-level credit for visual evidence. The authors report improvements over Qwen3.5-9B on 21 of 22 benchmarks, with a 17.70-point gain on average in scientific understanding.

---

### 5. Sage Evolve: A Self-Evolving Framework Driven by Blackbox Dynamic Observation
**Authors:** Guangran Cheng, Youqing Fang, Xincong Hu, Lingkai Kong, Xintian Shen, Hanyu Sun, Yanan Sun, Yinhao Tang, Yue Wu, Yicheng Xu, Lin Yang, Zhuo Zhang, Qi Zhang
**arXiv:** [arxiv.org/abs/2612.24800](https://arxiv.org/abs/2612.24800)
**Summary:** Sage Evolve separates post-training from an independently evolving black-box evaluation loop so that new tests can identify weaknesses without exposing their items to training. Applied to a mixture-of-experts model with 35B total and 3B active parameters, the framework improved scores on public benchmarks including RULER, MRCR v2, and IFBench.

---

### 6. Touch in the Loop: Hierarchical Visuo-Tactile World Action Models for Contact-Rich Manipulation
**Authors:** Moyang Liu, Chen Gao, Yuhang Zheng, Yujie Zang, Qingda Hu, Yupeng Zheng, Yizhou Hong, Zhiwei Yang, Shuicheng Yan, Si Liu, Wenchao Ding
**arXiv:** [arxiv.org/abs/2612.13532](https://arxiv.org/abs/2612.13532)
**Summary:** TouchCompass predicts future visual observations, tactile signals, and actions while using live tactile feedback to correct ongoing robot movements and adjust upcoming ones. The authors report a real-world task score of 73.75, 23 points above their strongest baseline, rising to 79.75 with TouchAtlas pretraining.

---

### 7. Finding scientific opportunities for artificial intelligence
**Authors:** Zhongxiang Sun, Jiahao Zhao, Haolang Lu, Jiayuan Ding, Qi Li, Liang Pang, Kun Wang, Jun Xu, Ji-Rong Wen
**arXiv:** [arxiv.org/abs/2612.23625](https://arxiv.org/abs/2612.23625)
**Summary:** AI Science Navigator scans scientific literature to identify research questions where AI might help and assembles evidence relevant to those questions. The authors screened 24,349 question records across 24 fields and found that supplying task-specific evidence improved ratings of model-generated plans; studies on four selected questions yielded measurable gains.

---

### 8. SWE-Quant: Benchmarking Coding Agents on Real-World Quantitative Finance Tasks
**Authors:** Yifei Li, Zhehao Yin, Jie Yan, Zhensu Sun
**arXiv:** [arxiv.org/abs/2612.21946](https://arxiv.org/abs/2612.21946)
**Summary:** SWE-Quant evaluates coding agents on 200 tasks drawn from real pull requests across 12 quantitative-finance repositories, using tests that check quantitative and regression requirements. The strongest models solved under 60% of tasks, and silent quantitative or regression violations accounted for 72% of failures.

---

### 9. Edge-Expert VLA: Efficient Multi-View Integration for Vision-Language-Action Models
**Authors:** Sohyun An, Jieyu Lin, Anxhelo Diko, Ziyun Li, Vikas Natesh, Gianmarco Ottavi, Ennio Salemi, Cho-Jui Hsieh, Yuchen Cui, Chiao Liu, Barbara De Salvo, Stefano Ambrogio
**arXiv:** [arxiv.org/abs/2612.15996](https://arxiv.org/abs/2612.15996)
**Summary:** Edge-Expert VLA gives each additional camera a lightweight encoder that supplies one token directly to action generation, bypassing the main vision-language model. In the reported comparison, going from one to five cameras added 25% inference FLOPs instead of 214.5% with conventional multi-view processing.

---

### 10. Hierarchical Policy Learning for Dexterous Manipulation: Status and Future
**Authors:** Yunsong Zhou, Kailin Li, Xiaosong Jia, Xuekun Jiang, Hangxu Liu, Chaojian Shi, Kaipeng Fang, Jinchuan Shi, Kaifeng Zhang, Yunzhe Pan, Guanqi He, Xinyu Chen, Letian Wang, Jianyu Chen, Lixin Xu, Hongyang Li, Dong Wang, Lue Fan, Lixin Yang, Hongzi Zhu, Minyi Guo, Cewu Lu, Junchi Yan, Yugang Jiang, Zhaoxiang Zhang, Bin Zhao, Weinan Zhang
**arXiv:** [arxiv.org/abs/2612.24999](https://arxiv.org/abs/2612.24999)
**Summary:** This survey organizes dexterous manipulation into task decision-making, motion generation, and contact execution, and reviews how methods and training data connect those layers. The authors argue that contact execution is becoming the main bottleneck and identify contact data and evaluation infrastructure as priorities.

---

### 11. Anneal: Hand Pose, Camera Trajectory, and Action Language from a Single World Model for Egocentric Video
**Authors:** Pingxin Ku, Runze Lv, Siyuan Chen, Jiahong Zhang, Irvine Lu, Xinlei Yi
**arXiv:** [arxiv.org/abs/2612.24835](https://arxiv.org/abs/2612.24835)
**Summary:** Anneal adapts a single Cosmos 3 world model to predict 3D poses for both hands, metric head-camera motion, and per-hand action language from egocentric clips. The authors report 6.7 seconds of processing per 16-second clip on one GPU and lower wrist and finger errors as training data scales.

---

### 12. Delta-Softmax Attention: Unbounded Recall with Key-Selective Erasure and Constant-Memory Scaling
**Authors:** Ping Guo, Tiantian Zhang, Rui Zhang, Xiaotian Song, Xi Lin, Mingxuan Yuan
**arXiv:** [arxiv.org/abs/2612.20844](https://arxiv.org/abs/2612.20844)
**Summary:** Delta-Softmax Attention adds key-selective erasure to full attention so it can drop outdated memory pages while retaining facts that remain relevant. An adaptation of Qwen3.5-9B reportedly compressed its 262K-token state 12-fold, to 689 MB, while scoring above full memory on LongBench v2.

---

### 13. TileStream: A Codec-Guided Omni Model for Offline and Streaming Video Understanding
**Authors:** Kaichen Zhang, Wei Liu, Wei Huang, Peixian Chen, Weibo Gu, Xing Sun, Xiaojuan Qi
**arXiv:** [arxiv.org/abs/2612.24502](https://arxiv.org/abs/2612.24502)
**Summary:** TileStream uses video codec bit cost to merge predictable image regions into coarse tiles without dropping spatial coverage, and processes the resulting tiles alongside audio and text. Across the reported evaluations it used 2.5 to 3.5 times fewer visual tokens than dense input and cut time to first token from 10.50 to 3.51 seconds for a 256-frame prefix.

---

### 14. Connecting the Dots: Turning Video Collections into Illustrated Learning Reports
**Authors:** Zhengyang Liang, Ming Li, Kun Zhu, Lizi Liao
**arXiv:** [arxiv.org/abs/2612.21700](https://arxiv.org/abs/2612.21700)
**Summary:** Educational Video Agent builds a source-linked outline across video collections and revisits original clips and frames to recover details for illustrated reports. On a benchmark of 240 collections, its shared memory increased knowledge coverage by 6.18 percentage points and improved average exam accuracy for 14 model readers by 7.14 points versus reports without that memory.

---

### 15. Poisson-Kernel Attention Initialization for Sparse MoE Pretraining
**Authors:** Jiang Wu, Yutong Song, Hongbo Wang, Guanghe Cao, Jeff Lei Liang
**arXiv:** [arxiv.org/abs/2612.12933](https://arxiv.org/abs/2612.12933)
**Summary:** Poisson-kernel initialization gives rotary attention heads different lookback ranges to keep shallow experts learning during sparse mixture-of-experts pretraining. On the tested 5B model, it reached the standard baseline's 20,000-step validation loss with 39% fewer tokens, without changing the architecture or objective.

---

### 16. CertMem: Towards Reliable Long-Term Memory for LLM Agents via Certain Answers
**Authors:** Enhao Huang, Kaichun Hu, Yiming Li, Mengze Hong, Di Jiang, Wangze Ni, Zhan Qin, Kui Ren
**arXiv:** [arxiv.org/abs/2612.24625](https://arxiv.org/abs/2612.24625)
**Summary:** CertMem stores fact versions with source priorities and dependencies, answering only when the same value holds across all preferred resolutions of conflicting evidence. The authors report fewer wrong answers when dependencies change, facts are deleted, or evidence does not establish a single ordering, while reading fewer tokens than a full-context approach.

---

### 17. From States to Transitions: Revisiting Representation Alignment in World-Action Models
**Authors:** Zhihao Xie, Yuanhao Wang, Jingxin Wang, Yuxin Cheng, Ziyang Ye, Haobo Li, Yanzhe Wu, Boyao Han, Evelyn Zhang, Junchao Huang, Junfeng Wu, Xinting Hu, Li Jiang
**arXiv:** [arxiv.org/abs/2612.24271](https://arxiv.org/abs/2612.24271)
**Summary:** DRAWAM trains world-action models to predict latent transitions that capture how actions change a scene rather than align with static visual features. The system achieved 83.7% average success on LIBERO-Plus and was also evaluated in zero-shot real-world robot deployments.

---

### 18. AstroWM: Recursive World Modeling for Astronomical Transient Forecasting
**Authors:** Jingyi Liu, Ge-Peng Ji, Yulian Wu, Chong-Chong He, Salman Khan, Fahad Shahbaz Khan, Rao Muhammad Anwer
**arXiv:** [arxiv.org/abs/2612.24370](https://arxiv.org/abs/2612.24370)
**Summary:** AstroWM updates a bounded memory as new measurements arrive, conditioning each forecast on the time and configuration of the next observation. On four transient-forecasting tasks built from Zwicky Transient Facility data, the authors report stronger performance than the compared baselines and more stable predictions at longer intervals.

---

### 19. More Agents, More Echo: Why LLM Multi-Agent Systems Overlook What Only One Agent Knows
**Authors:** Enhao Huang, Nanjun Zhou, Yiming Li, Mengze Hong, Benying Tan, Zhan Qin, Kui Ren
**arXiv:** [arxiv.org/abs/2612.24280](https://arxiv.org/abs/2612.24280)
**Summary:** The authors find that LLM agent teams can get worse as they grow when members repeat widely held facts and neglect decisive information known to just one agent. A training-free protocol that sends facts only to agents missing them raised Gemma accuracy from 30.0% to 93.8% in the reported evaluation.

---

### 20. AGX Cave: A Physics-Based Learning Framework for Autonomous Heavy Machinery and Mobile Robots
**Authors:** Karam Daaboul, Viktor Wiberg, Erik Wallin, Daniel Lindmark, Anna Johansson, Nikolaos Iakovidis, Gerhard Neumann, Martin Servin
**arXiv:** [arxiv.org/abs/2612.15111](https://arxiv.org/abs/2612.15111)
**Summary:** AGX Cave separates reusable physics and robot models from task definitions and training workflows for systems interacting with deformable terrain. The paper uses excavation and locomotion experiments to show how soil properties and yielding ground change learned behavior.
