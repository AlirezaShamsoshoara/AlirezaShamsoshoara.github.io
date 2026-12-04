---
title: "Daily AI Papers — December 04, 2026"
date: 2026-12-04
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-04/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - embodied-ai
  - world-models
  - agentic-learning
---

### 1. PuzzleMixEscape: Let Multimodal Large Language Models Explore, Think, and Act
**Authors:** Ran Chen, Haodong Wang, Haojian Huang
**arXiv:** [arxiv.org/abs/2612.00725](https://arxiv.org/abs/2612.00725)
**Summary:** PuzzleMixEscape evaluates multimodal agents in 94 interactive 3D escape-room levels, separating exploration, puzzle reasoning, and multi-stage execution. Six frontier models reach up to 81.8% escape rates with localized clues but fall to 9.1% when difficult puzzles require extensive exploration; selective evidence-grounded CoordMem memory improves the reported escape rate by 4.2%.

---

### 2. Time to Ground: Can GUI Grounding Match Human Efficiency?
**Authors:** Chenhao Dang, Jiahe Song, Tonghan Wang, Xiaoce Wang, Li Meng, Chuang Wang, Hengrui Kang, Zhutao Lv, Junyan Ye, Conghui He, Weijia Li
**arXiv:** [arxiv.org/abs/2611.41659](https://arxiv.org/abs/2611.41659)
**Summary:** ScreenSpot-Efficiency benchmarks GUI grounding on 9,160 tasks and introduces H-GATE to jointly measure accuracy and latency against human expert completion times. Evaluations across 38 models and seven GPU types find substantial efficiency gaps on difficult interfaces, with extended reasoning and zooming generally reducing efficiency and visual-token reductions producing model-dependent trade-offs.

---

### 3. Recurloop Transformer: Superposition Across Depth and Tokens
**Authors:** Wenjun Feng, Yifei Shen, Hao Liu, Jinbo Sun, Haoxiang Guan, Guang Liang, Xiaoqian Cheng, Zhouchen Lin, Bin Shao, Jiyan He
**arXiv:** [arxiv.org/abs/2612.03907](https://arxiv.org/abs/2612.03907)
**Summary:** Recurloop Transformer combines shared-weight depth loops and cross-token recurrence using gated feedback, two-stream multiplexing, and a periodic multi-pass schedule. Across 113M to 1.3B parameters, it outperforms matched-compute baselines with up to 2.39-fold FLOP efficiency and 1.64-fold to 1.85-fold H100 training speedups, while parallel KV caching better aligns decoding with training.

---

### 4. Seoul World Model 2: Agentic Simulation of a Real City from Ground to Sky
**Authors:** Geon Yeong Park, Gayoung Lee, Jungho Lee, Minhyeok Heo, Minkyung Kwon, Hyunwook Choi, Junho Kim, Jong Chul Ye, Sujung Kim, Jin-Hwa Kim
**arXiv:** [arxiv.org/abs/2612.05086](https://arxiv.org/abs/2612.05086)
**Summary:** Seoul World Model 2 turns natural-language scenarios into location-aware simulations by consulting geospatial records, planning camera routes, and generating street-level or aerial views. Joint aerial and street-level training reduces street-level FVD by 27.3% and aerial camera error by 65.9% relative to its predecessor, with leading simulation results among the evaluated models.

---

### 5. Agentic Geometric Perception
**Authors:** Seokju Cho, Chan Hee Song, Abhishek Badki, Hang Su, Bowen Wen, Ryo Hachiuma, Byung-Kwan Lee, Siyi Chen, Valts Blukis, Chiao-An Yang, Sifei Liu, Stan Birchfield, Jan Kautz, Seungryong Kim, Yu-Chiang Frank Wang, Min-Hung Chen
**arXiv:** [arxiv.org/abs/2612.06322](https://arxiv.org/abs/2612.06322)
**Summary:** Agentic Geometric Perception lets an off-the-shelf coding agent write and execute a sample-specific inference program using existing geometry methods as tools, without task-specific training. Across 12 tasks involving pose estimation, point tracking, and view synthesis, it surpasses the strongest existing method in 15 of 16 benchmark settings with accuracy improvements up to 5.8-fold.

---

### 6. From Visual Questions to Execution: Learning Embodied Agents via Evidence-Grounded Agentic Post-Training
**Authors:** Zhe Hu, Rui Jiang, Ying Chen, Zhifeng Gu, Chunyu Sun, Weizhen Li, Lei Yi, Wenwei Zhang, Jing Li, Yixiao Ge
**arXiv:** [arxiv.org/abs/2612.05163](https://arxiv.org/abs/2612.05163)
**Summary:** EviPilot learns visual evidence use through a persistent Python workspace, cold-start supervised fine-tuning, and agentic reinforcement learning with verifiable answer rewards. Despite using fixed visual inputs rather than simulator rollouts during post-training, the resulting policy improves 12 visual benchmarks and transfers to closed-loop VIGIL and EmbodiedBench execution.

---

### 7. USDCraft v2: Self-Improving Physics-Typed Programmatic Modeling of Everyday Objects for Simulation
**Authors:** Chuanrui Zhang, Duomin Wang, Zaijia Yang, Lu Shi, Daquan Zhou, Ruihua Zhang, Ziwei Wang
**arXiv:** [arxiv.org/abs/2612.03411](https://arxiv.org/abs/2612.03411)
**Summary:** USDCraft v2 generates simulation-ready objects as executable programs whose parts receive distinct rigid, rod, shell, or volume physics types and couplings. A self-improving validation and repair loop carries fixes across assets, improving stability and function on DailyAct and enabling policies trained on generated deformable objects to transfer to a real robot.

---

### 8. AnyFlow 2.0: Large-Scale Video Diffusion Distillation with Distributional Trajectory Regression
**Authors:** Yuchao Gu, Guian Fang, Yiren Song, Junyi Wu, Lan Chen, Jingyu Xin, Yuxin Jiang, Guanqi Zhan, Liming Lu, Junyu Chen, Wenhang Ge, Qi Mao, Yixuan Ye, Dongyue Lu, Junchao Huang, Mike Zheng Shou, Song Han, Han Cai
**arXiv:** [arxiv.org/abs/2612.05524](https://arxiv.org/abs/2612.05524)
**Summary:** AnyFlow 2.0 distills diffusion models with distributional trajectory regression, applying trajectory and distribution supervision to the same intermediate on-policy student states. Its single-stage framework improves diversity and stability across 5.6B to 33B image, video, and omnimodal models, and provides stronger trajectory initialization for autoregressive video world models and streaming rendering.

---

### 9. Grounded Policy Learning for Computer Use Agents
**Authors:** Hyunseo Yang, Byungwoo Jeon, Jinheon Baek, Jinwoo Shin
**arXiv:** [arxiv.org/abs/2612.04357](https://arxiv.org/abs/2612.04357)
**Summary:** Grounded Policy Learning uses counterfactual screenshot and description pairs to reward computer-use actions that depend on the current screen rather than only on instructions and action history. With 1,000 demonstrations, it increases OSWorld-Verified success from 37.6% to 48.0% on Qwen3.5-9B and from 63.6% to 68.3% on UI-Venus-2-9B, while improving measured screen sensitivity.

---

### 10. WBench-Long: Benchmarking Interactive World Models from Minute to Hour
**Authors:** Kaining Ying, Hengrui Hu, Siyu Ren, Fengjiao Chen, Xuezhi Cao, Henghui Ding
**arXiv:** [arxiv.org/abs/2612.05396](https://arxiv.org/abs/2612.05396)
**Summary:** WBench-Long evaluates interactive world-model navigation and spatial memory in 840 sessions across 120 environments, lasting from one minute to one hour. Tests of 17 open-weight models expose generation limits, worsening directional control, and declining revisit success, with even the strongest model falling from 82.52% success within two minutes to 19.39% beyond ten minutes.

---

### 11. Signals, Not Verdicts: Stateful Runtime Protection for Tool-Using Agents
**Authors:** Tiancheng Zhu, Mingjie Chen, Mingxue Zhang, Tian Gao, Rui Yang, Yuxuan Xi, Chaohui Xu, Shifeng Peng, Shuang Huang, Junhua Liu, Cong Liu, Guoping Hu, Kui Ren
**arXiv:** [arxiv.org/abs/2612.06137](https://arxiv.org/abs/2612.06137)
**Summary:** PrismGuard separates structured task and environment state from question-conditioned runtime risk signals, using parallel answer scoring and deterministic rules instead of a monolithic generated verdict. Offline and closed-loop evaluations report stronger safety detection with fewer false alarms, while reducing AgentDojo attack success from 36.58% to 8.26% and retaining 89.41% benign utility at 138.7 ms mean guard latency.

---

### 12. Rethinking Active Perception with Passive VLMs
**Authors:** Sangoh Lee, Sangwoo Mo, Wook-Shin Han
**arXiv:** [arxiv.org/abs/2612.03306](https://arxiv.org/abs/2612.03306)
**Summary:** A frozen vision-language model can select camera and interaction actions by stating needed evidence, predicting what an action will reveal, and reviewing the resulting observation without additional active-perception training. On ESI-Bench, Qwen3.8-27B and Muse Glimmer-30B approach oracle-view accuracy, and a physical mobile-manipulator evaluation reaches 66.9% question-answering accuracy compared with 24.4% from the initial view.

---

### 13. AirViewCars: Aerial Views for Active Fine-Grained Vehicle Recognition
**Authors:** Lan Luo, Haojia Wei, Jue Chen, Ziqi Ye, Xue Jiang, Zhihang Zhong, Yue Zhou
**arXiv:** [arxiv.org/abs/2612.05439](https://arxiv.org/abs/2612.05439)
**Summary:** AirViewCars supplies drone photographs of ground vehicles across elevations and altitudes, with brand and model labels and vehicle-relative camera positions. A reinforcement-learning viewpoint selector improves fine-grained recognition over random acquisition when observations are limited, with brand-specific adaptation providing further gains as views accumulate.

---

### 14. ABot-World-0.5: Reliable Physical Intelligence via Scaling
**Authors:** Fan Jiang, Zhaoxu Sun, Mengchao Wang, Ziyu Zhu, Chiyu Wang, Yunpeng Zhang, Xue Zheng, Wenlin Liu, Yun Wang, Junfeng Ni, Mingju Gao, Hongyu Pan, Yilun Chen, Zhongxu Sun, Yandan Yang, Fei Yu, Zengye Ge, Mingchao Sun, Yu Liu, Yongchang Zhang, Zhicheng Liu, Zhe Gao, Tingbing Xu, Jiacheng Sui, Junnan Lai, Nianfei Fan, Shufeng Liu, Yuan Liu, Fei Lu, Mu Xu, Ning Guo
**arXiv:** [arxiv.org/abs/2612.05986](https://arxiv.org/abs/2612.05986)
**Summary:** ABot-World-0.5 pairs the Iris-5B action-conditioned video model with the Halo-30B audiovisual model to study how reliable physical consequences scale with interaction data and capacity. Increasing training samples from 150,000 to 1.2 million more than doubles physical reliability, while the larger model improves multi-agent reactions and long-term memory and supports synchronized 720p video at 24 FPS through its inference stack.

---

### 15. Dream-Folding-Bench: Can Coding Agents Fold Proteins on Their Own?
**Authors:** Tong Zheng, Yanshuo Chen, Xidong Wu, Zheng Zhang, Ruoqiao Wei, Meiqi Guo, Huiwen Bao, Rui Liu, Yisi Liu, Hance Su, Kelin Yu, Mingtian Tan, Tianxin Wei, Guannan Qu, Xinwu Cheng, Heng Huang
**arXiv:** [arxiv.org/abs/2612.05675](https://arxiv.org/abs/2612.05675)
**Summary:** Dream-Folding-Bench tests 12 frontier coding agents on CASP16 all-atom protein-structure prediction under fixed time budgets, without auxiliary neural networks and with or without sequence and structure database access. The best agents achieve mean GDT_TS scores of 56.9 open-book and 24.1 closed-book, approaching AlphaFold 3 on close-template targets but remaining far behind when no matching template is found.

---

### 16. DR Tulu 2: Scaling Simulated Environments for Deep Research Agents
**Authors:** Zijian Chen, Gonçalo Faria, Jingming Zhuo, Rulin Shao, Shashank Gupta, Dongfu Jiang, Luke Zettlemoyer, Pang Wei Koh, Noah A. Smith, Faeze Brahman, Pradeep Dasigi, Akari Asai
**arXiv:** [arxiv.org/abs/2612.02821](https://arxiv.org/abs/2612.02821)
**Summary:** DR-Anything co-designs research questions, verifiers, and simulated search environments from document collections to scale long-horizon reinforcement learning for Deep Research agents. Local retrieval cuts search wait time per rollout 233-fold without a reported sim-to-real gap across web, finance, and science, and DR-Tulu2-4B leads open Deep Research agents on nine of ten evaluated benchmarks.

---

### 17. Divide and Accelerate: Exploiting Source-Target Asymmetry for Efficient Video Editing
**Authors:** Hao Phung, Matan Levy, Kfir Aberman, Hadar Averbuch-Elor
**arXiv:** [arxiv.org/abs/2612.06310](https://arxiv.org/abs/2612.06310)
**Summary:** Divide and Accelerate identifies greater feature redundancy in source-video tokens than in generated target tokens across denoising steps and neighboring frames. Its training-free DnA framework independently tunes caching and temporal token reduction for each role, improving editing quality-compute trade-offs while preserving fidelity at up to tenfold FLOP acceleration.

---

### 18. CodingDINO: Learning to Represent What We See as Code with Agentic Reinforcement Learning
**Authors:** Qize Yu, Hanzhen Zhang, Yue Chen, Jiarui Lu, Tianxing Chen, Siqiao Huang, Wenxuan Song, Minghua He, Yuran Wang, Junbo Niu, Zhengyu Jia, Zhihui Shang, Bowen Ping, Xianming Liu, Haoang Li, Ping Luo, Shuchang Zhou, Zijian Wang
**arXiv:** [arxiv.org/abs/2611.40817](https://arxiv.org/abs/2611.40817)
**Summary:** CodingDINO trains language models to reconstruct images and videos as executable SVG, HTML, ThreeJS, Blender, and animation programs through supervised learning followed by multi-turn agentic reinforcement learning. Execution validity and visual consistency rewards produce strong results across six vision-to-code benchmarks, while the single-pass variant retains 85.4% of the full system's average quality without rendering feedback.

---

### 19. TTT-Drive: Test-Time Scene Memory for Feed-Forward Dynamic Urban Reconstruction
**Authors:** Duochao Shi, Weijie Wang, Donny Y. Chen, Huanyi Zheng, Jia-Wang Bian, Bohan Zhuang, Hao Chen, Chunhua Shen
**arXiv:** [arxiv.org/abs/2612.04347](https://arxiv.org/abs/2612.04347)
**Summary:** TTT-Drive reconstructs dynamic urban scenes by exchanging spatial evidence within synchronized camera views and aggregating features over time in fast-weight memory. Separating static and dynamic Gaussians with motion-aware supervision improves full-image and moving-object quality on nuScenes and zero-shot driving datasets while remaining feasible at horizons where several attention-based baselines exhaust memory.

---

### 20. Compatible Multimodal Continual Learning Across Model Upgrades
**Authors:** Marco Garosi, Niccolò Biondi, Tatiana Tommasi, Massimiliano Mancini, Elisa Ricci
**arXiv:** [arxiv.org/abs/2612.05233](https://arxiv.org/abs/2612.05233)
**Summary:** CoBe enables multimodal continual-learning systems to upgrade their base model without original task data by recording task bequests of web-retrieved images, generated questions, and answers when each task is learned. Training a replacement model on those bequests achieves 38 compatible replacements across 72 configurations versus at most ten for baselines, preserving acquired skills without requiring the retired model or matching architectures.
