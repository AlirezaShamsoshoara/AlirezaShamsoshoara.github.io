---
title: "Daily AI Papers — November 30, 2026"
date: 2026-11-30
permalink: /blog/ai-papers/2026/11/daily-ai-papers-11-30/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - embodied-ai
  - world-models
  - reinforcement-learning
---

### 1. EponaX: Recipes for Training and Deploying World-Action Models in the Real World
**Authors:** Mingxiao Li, Zhijian Shu, Wei Yin, Jiawei Xu, Mingkai Jia, Alan Liang, Zhizhou Zhong, Shiyao Li, Dongyue Lu, Liang Yue, Zeyuan Xu, Kaicheng Zhang, Xiao-Xiao Long, Lingdong Kong, Qian Zhang
**arXiv:** [arxiv.org/abs/2611.35081](https://arxiv.org/abs/2611.35081)
**Summary:** EponaX compresses multi-camera driving observations and structured navigation into a world-action model trained with future appearance, geometry, and semantic prediction, while retaining only trajectory planning at deployment. Trained on approximately 35,000 hours of driving data, it reports 92.5 PDMS on NAVSIM v1 after GRPO and 10 Hz onboard planning over approximately 240 km, with 3-5 safety-related driver interventions per 100 km.

---

### 2. BaseRSI: Recursive Self-Improvement of a Base Vision-Language Model via Training-Free Harness Internalization
**Authors:** Mingda Zhang, Yuanhao Dong, Qiang Huang, Rui Qian, Yanjin Li, Zhenyu Liu, Xiao Huang, Zihao Yang, Jian Wang, Pinjia He, Xiaoying Tang
**arXiv:** [arxiv.org/abs/2611.24578](https://arxiv.org/abs/2611.24578)
**Summary:** BaseRSI recursively internalizes the benefits of a vision-language model's improved prompts and tools through training-free weight edits derived from block-level activation differences. Its ReGap and ReKey mechanisms write these signals into selected key-value neurons, with experiments across ten visual-reasoning benchmarks reporting improvements on both in-distribution and held-out tasks.

---

### 3. LongWM-Bench: Benchmarking Persistent and Navigable Worlds over Long-Horizon Interaction
**Authors:** Jiaming Wang, Yufei Chen, Jiangtao Wu, Zhiqi Bai, Ziming Pan, Yanghai Wang, Fangqi Zhu, Chengting Yu, Liangyu Yuan, Qinghe Wang, Jiaxin Xie, Wenbo Su, Zhaoxiang Zhang, Jiaheng Liu
**arXiv:** [arxiv.org/abs/2611.36088](https://arxiv.org/abs/2611.36088)
**Summary:** LongWM-Bench evaluates interactive world models on 300 tasks with 60-180-second rollouts, testing sustained control, revisits, temporal consistency, and physical and causal validity. Evaluation of 12 models finds that similar visual consistency can conceal large differences in memory retention and that coherent scene evolution remains a common weakness.

---

### 4. MediaStormBench-CameraLog: Can Multimodal Models Identify a Camera's Log Curve?
**Authors:** Ming Ma, Wenhao Hu, Qichao Wang, Yuhao Wang, Junpeng Zhao, Qiyi Wang, Fangrui Zhang, Zhiqian Lai, Shanxin Guan, Haoyi Pei, Hongan Chen, Rui Gong
**arXiv:** [arxiv.org/abs/2611.32172](https://arxiv.org/abs/2611.32172)
**Summary:** CameraLogBench tests whether multimodal models can identify a camera's logarithmic recording curve from professionally shot footage without metadata, using vendor-formula controls to separate photometric measurement from semantic guessing. Across 11 models, accuracy on real footage barely exceeds a majority-class guess and models rarely abstain when the correct option is absent, exposing dependence on scene and brand priors.

---

### 5. LightDecision-1: An Open-Vocabulary Probabilistic Multimodal Decision Model
**Authors:** 1 Team, Junhao Shen, Mingqi Gao, Zishan Xu, Enjun Du, Zirong Chen, Xinye Li, Jinyang Huang, Zhanqiu Zhang, Yiwen Guo, Hong Cheng
**arXiv:** [arxiv.org/abs/2611.37375](https://arxiv.org/abs/2611.37375)
**Summary:** LightDecision-1 introduces 4B and 27B multimodal decision models that assign probabilities to variable sets of natural-language actions or answers in one forward pass, using a permutation-equivariant option-comparison head. After supervised fine-tuning and calibration-oriented reinforcement learning, the 27B model reports 41.33% progress on GameWorld and 48.67% success on EmbodiedBench-Habitat, alongside sub-second latency and order-invariant decisions.

---

### 6. Maco-RL: Scaling Agent Capabilities with Mixed-Task Reinforcement Learning
**Authors:** Jiacheng Zhang, Qixing Zhou, Haiyang Wang, Qipeng Gu, Shuzhe Wu, Feiyang Pan, Lue Fan, Dandan Tu, Zhaoxiang Zhang
**arXiv:** [arxiv.org/abs/2611.34703](https://arxiv.org/abs/2611.34703)
**Summary:** Maco-RL scales mixed-task reinforcement learning through quota-based asynchronous rollout scheduling and Tri-Buffer Sampling, balancing task gradients and exploration across different mastery levels. Across five benchmarks, it raises Qwen3.5-27B's overall score from 43.6 to 54.2 and then 60.1 with continual expansion, while outperforming single-task RL with less policy-update compute.

---

### 7. More Informed Teachers, Less Reliable Supervision: An Empirical Analysis of Privileged On-Policy Distillation for Retrieval-Augmented Generation
**Authors:** Shaoping Huang, Chenhui Hu, Zhuoran Jin, Jiachun Li, Chenhao Yuan, Tianyi Men, Shizhu He, Jun Zhao
**arXiv:** [arxiv.org/abs/2611.36826](https://arxiv.org/abs/2611.36826)
**Summary:** This study finds that giving an on-policy distillation teacher gold answers or evidence can make supervision less useful because the teacher scores the student's sampled tokens rather than supplying the training sequence. Matched experiments show a 2.05-point HotpotQA F1 reduction with gold evidence and attribute the reversal to reachability, projection, and compatibility bottlenecks that reward rescaling alone cannot resolve.

---

### 8. WISER-RL: A Wake-Sleep Learning Mechanism for Robot Reinforcement Learning from One Demonstration
**Authors:** Kwunhang Wong, Yang Bai, Qingyang Bao, Liudi Yang, Chenzhi Liu, Jiehong Lin, Wei Huang, Lin Li, Ziyuan Liu, Yujie Yang, Gitta Kutyniok, Zhongrui Wang, Xiaojuan Qi
**arXiv:** [arxiv.org/abs/2611.34043](https://arxiv.org/abs/2611.34043)
**Summary:** WISER-RL learns robot control from one demonstration through wake-stage GPT-assisted practice and sleep-stage conflict-aware reweighting, imitation, and offline advantage-guided reinforcement learning. After final online PPO refinement, the autonomous policy reports 100% success in the paper's evaluations on each of six LIBERO tasks and trials on each of two real-robot tasks.

---

### 9. SuperNav-1.5: Structured Spatial Memory For Agentic Navigation Systems
**Authors:** Jiarui Guo, Jinkai Zhang, Yuanhong Yu, Yongchen Zai, Futang Zhu, Ruizhen Hu, Sida Peng, Xiaowei Zhou
**arXiv:** [arxiv.org/abs/2611.29912](https://arxiv.org/abs/2611.29912)
**Summary:** SuperNav-1.5 equips navigation agents with an area-segmented occupancy map and map-grounded memory nodes that support executable routes, exploration, and relocalization across sessions. The system outperforms baselines on single-object, multi-object, and demand-driven navigation benchmarks, with strong path-efficiency gains, reusable scene memory, and a real-quadruped deployment.

---

### 10. REE: A Scientific Research Entrance Exam for AI Agents
**Authors:** Zeqi Zhou, Minghao Liu, Jiarui Liu, Qingcheng Zeng, Rui Yang, Tianyu Liu, Zetao Yang, Wenqiang Zu, Enduo Zhao, Heng-Jui Chang, Lun-Hsin Kuo, Meng-Fu Chen, Haokai Zhao, Weijia Zhang, Jen-Tse Huang, Stephen Huang, Eli Cheung, Zhijing Jin, Mona Diab, Weihao Xuan
**arXiv:** [arxiv.org/abs/2611.34646](https://arxiv.org/abs/2611.34646)
**Summary:** REE evaluates autonomous research agents on 100 expert-reviewed open-ended problems spanning five scientific areas and 23 domains, allowing up to 12 hours to improve a working starter solution. Under its comparison protocol, Claude Opus 5.5 and GPT-6.1 Sol outperform established expert solutions on 86% and 81% of problems, respectively, mostly by tailoring or combining existing methods.

---

### 11. LEAP: Lean as Policy for Verifiable Robot Control
**Authors:** Weichen Fan, Kairui Hu, Haiwen Diao, Siyuan Hu, Ziyi Wang, Ziqi Huang, Ziwei Liu
**arXiv:** [arxiv.org/abs/2611.36564](https://arxiv.org/abs/2611.36564)
**Summary:** LEAP asks a language-model agent to specify a robot task's feasible action family in Lean 4, separating goals, physical laws, embodiment constraints, and user preferences before choosing an action. LEAP-Harness checks selected joint commands with exact interval arithmetic and optionally the Lean kernel before execution, with checks limited to the stated specification and evaluations on RoboDojo, RoboCasa365, and LIBERO-Pro.

---

### 12. Agent Learning from Single-Feedback Deployment Experience
**Authors:** Rong-Xi Tan, Yizhuo Li, Wenjie Wang, Xiaoye Qu, Qiwei Chen, Tong Zhu, Yun Luo, Zhi Wang, Chao Qian, Yu Cheng, Yang Yang, Yafu Li
**arXiv:** [arxiv.org/abs/2611.35765](https://arxiv.org/abs/2611.35765)
**Summary:** The paper introduces DEAL, a testbed for learning from sequential deployment tasks with only one live feedback signal per task, and identifies an exploration bottleneck in single-rollout reinforcement learning. Its Self-Rewarded Exploration method expands trajectories from isolated task snapshots and anchors self-rewards to live feedback, improving deployment performance and unseen-task generalization on Gemma4-E4B-IT and Qwen3.5-9B while preserving general capabilities.

---

### 13. ALV: Advancing Whole-Body Intelligence in Reverse, from Action to Language to Vision
**Authors:** Cao Zhuo, Zhang Yingsheng, Qi Zekun, Chen Xuchuan, Li Zekai, Liu Dairu, Yu Ruixi, Niu Luyang, Wang He, Yi Li
**arXiv:** [arxiv.org/abs/2611.37854](https://arxiv.org/abs/2611.37854)
**Summary:** ALV builds humanoid whole-body intelligence from the body up by learning tracker-verified actions, then language-conditioned motion, and finally visual conditioning with teleoperated demonstrations. Experiments report robust execution across trackers, perturbations, and long horizons, better online instruction switching, and a motion prior that improves subsequent vision-language-action training.

---

### 14. MemoRenderer: Code-Driven Generative World Rendering with Geometry-Aligned Memory
**Authors:** Ming Lin, Li Yin, Zehuan Huang, Yuzhen Wang, Yang-Tian Sun, Haoran Feng, Jianyi Zhang, Zhenghao Song, Hongxing Fan, Yan-Pei Cao, Lu Sheng
**arXiv:** [arxiv.org/abs/2611.37359](https://arxiv.org/abs/2611.37359)
**Summary:** MemoRenderer improves code-driven world rendering with geometry-aligned visual memory, using world and canonical coordinate maps to retrieve historical appearance patches across viewpoints and object motion. A deduplicated instance-based memory bank reduces inference retrieval overhead, while CodeMemBench evaluations report better appearance consistency than recent generative renderers and learnable-memory baselines under matched conditioning.

---

### 15. DMTP: A Better First Token for Block Drafting via MTP
**Authors:** Yuhao Shen, Jianuo Huang, Yi Zhang, Yang Xu, Hao Yu, Xin Wang, Yucheng Li, Huiqiang Jiang, Xi Lin, Di Liu, Jun Zhang, Tianyu Liu, Bo Zheng, Dayiheng Liu, Jianwei Zhang, Cong Wang
**arXiv:** [arxiv.org/abs/2611.37561](https://arxiv.org/abs/2611.37561)
**Summary:** DMTP combines native multi-token prediction for a block's first token with parallel DFlash drafting for its continuation, passing the first token's hidden state through a lightweight residual. Across several Qwen models and context lengths, it reports up to 35.64% higher accepted length than DFlash2 on long-context workloads and 17.10%-23.75% higher serving throughput than DFlash.

---

### 16. MeshAxiom: An Agent-Native 3D Foundation Stack for Programmable Worlds
**Authors:** Yonghao Yu, Ruihan Yu, Sho Kuno, Muyao Niu, Yu-Ju Tsai, Zheng-Hui Huang, Fengbo Lan, Guixu Lin, Runyi Li, Chuanhao Li, Ming-Hsuan Yang, Kaipeng Zhang, Zhixiang Wang
**arXiv:** [arxiv.org/abs/2611.36484](https://arxiv.org/abs/2611.36484)
**Summary:** MeshAxiom generates explicit low-polygon meshes from an image and requested face count, training its geometry backend on 600,000 Unreal Engine assets to support inspectable and editable agent-built worlds. At a 4K-face budget it reports median generation of 6.7 seconds on one H200, and its export, rigging, and assembly tests use 2%-32% fewer language-model tokens and 7%-76% less time than dense inputs.

---

### 17. Intrinsic Layers: Unifying Amodal Layering and Intrinsic Decomposition for Object Editing and Cross-Scene Reinsertion
**Authors:** Rui Chen, Yue Gong, Xiang Li, Dongliang Shao, Le Zhang, Jun Huang, Xiaochao Qu, Luoqi Liu, Junlin Hu, Ting Liu
**arXiv:** [arxiv.org/abs/2611.37846](https://arxiv.org/abs/2611.37846)
**Summary:** IntrinsicLayers uses a shared diffusion Transformer trained on paired object-present and object-absent renders to jointly recover foreground, background, and complete intrinsic object attributes, including occluded regions. Its companion IntrinsicInsert model supplies insertion-response supervision and supports material editing and cross-scene reinsertion, including transparent and emissive interactions without explicit target-scene geometry or lighting.

---

### 18. KVAE-3.0: Extending Tokenizers Capabilities with Latent Alignment
**Authors:** Ivan Kirillov, Denis Parkhomenko, Andrey Shutkin, Kirill Chernyshev, David Chikovani, Kirill Malakhov, Azat Saginbaev, Alexander Ivanov, Ivan Mikheev, Egor Silvestrov, Valeria Kobenko, Ilya Vasiliev, Ilya Trushkin, Vladimir Chernyy, Konstantin Zakharov
**arXiv:** [arxiv.org/abs/2611.36545](https://arxiv.org/abs/2611.36545)
**Summary:** KVAE-3.0 presents audio, image, and video tokenizers with compact aligned latent spaces designed for reconstruction and downstream latent-diffusion generation. The report describes a 48 kHz stereo-audio VAE with a 50 Hz latent rate, improved image reconstruction and generative comparisons against FLUX.2-VAE, and video compression of 32 times spatially and four times temporally with favorable human-preference results.

---

### 19. RoboHarness-RL: Agentic Reinforcement Learning for VLM-Based Robot Manipulation
**Authors:** Liyang Li, Mingyu Liu, Xiaoman Li, Zhiyue Zhao, Jin-Chuan Shi, Canyu Zhao, Haokai Zhang, Jinyuan Tian, Linhao Zhong, Hao Chen, Chunhua Shen
**arXiv:** [arxiv.org/abs/2611.32016](https://arxiv.org/abs/2611.32016)
**Summary:** RoboHarness-RL improves compact vision-language models' robot manipulation through teacher-demonstration fine-tuning followed by multi-turn reinforcement learning over perception, planning, and control tool calls. Using Qwen3.5-9B and the memory-efficient LiteHarness, RL raises success from 31.2% to 44.0% on RoboTwin 2.0 and 57.8% to 73.3% on LIBERO-Pro while reducing repetitive calls and improving negative-feedback recovery.

---

### 20. GUI-JEV: Grounded Action Selection for Fast GUI Automation
**Authors:** Shuai Dong, Ziyue Wang, Ji Zhao, Yongfu Zhu, Wenzheng Chang, Caoyuan Ma, Haiyuan Wan, Taiqiang Wu, Xuehui Wang, Kanghui Tian, Xiangnan Wu, Congcong Wang, Kaiwen Tuo, Hongrui Wu, Siyuan Wang, Wenqi Shao, Zhongyu Wei, Jiaqi Wang
**arXiv:** [arxiv.org/abs/2611.35786](https://arxiv.org/abs/2611.35786)
**Summary:** GUI-JEV predicts grounded executable GUI action blocks in a single pass, replacing explicit reasoning traces with a visual pointer and specialized operation and parameter heads for type-free workflows. On its 129-task OSWorld-JEV benchmark, it reports 48.84 at 1.65 seconds per step, exceeding Qwen-CUA by 5.44 points with a 4.30-times relative speedup, while an on-demand writer enables 62.33 on OSWorld-Verified.
