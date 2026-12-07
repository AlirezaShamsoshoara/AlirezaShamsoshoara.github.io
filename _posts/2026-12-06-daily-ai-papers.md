---
title: "Daily AI Papers — December 06, 2026"
date: 2026-12-06
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-06/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - embodied-ai
  - vision-language-models
  - diffusion-models
---

### 1. Self-Reinforcing Creativity in Diffusion Generative Models
**Authors:** Maya Vishnevsky, Shelly Golan, Guy Ohayon, Daniel Cohen-Or, Or Patashnik
**arXiv:** [arxiv.org/abs/2612.06302](https://arxiv.org/abs/2612.06302)
**Summary:** This work fine-tunes diffusion models with a self-derived perceptual novelty reward and a KL penalty, encouraging outputs beyond the pretrained distribution without external supervision. Across toy distributions, MNIST, and text-to-image generation, the models retain coherent structure and image quality while producing novel samples through ordinary sampling rather than per-sample optimization.

---

### 2. Lost on Campus: Evaluating Embodied Spatial Reasoning of Vision-Language Models in the Wild
**Authors:** Zehan Zheng, Yanyuan Chen, Deming Li, Yutao Tang, Jianwen Xie, Alan Yuille, Jieneng Chen, Cheng Peng
**arXiv:** [arxiv.org/abs/2611.33145](https://arxiv.org/abs/2611.33145)
**Summary:** Lost on Campus evaluates embodied spatial reasoning in real outdoor environments reconstructed with 3D Gaussian Splatting, combining diagnostic question answering with closed-loop navigation across six capabilities. Experiments expose substantially weaker performance than in indoor settings, identifying spatial foresight and ego-allocentric localization as major bottlenecks.

---

### 3. Copanion: Towards a Trustworthy Autonomous Research Agent
**Authors:** Xiaohe Bo, Ruifeng Hu, Jianxun Lian, Haotian Li, Ji Zhu, Hao Liao, Xu Chen
**arXiv:** [arxiv.org/abs/2612.04936](https://arxiv.org/abs/2612.04936)
**Summary:** Copanion combines experience-driven research evolution, structured evidence contracts, interactive reports, and intermittent human steering to make autonomous research more auditable and controllable. Across scientific research, ML engineering, and LLM post-training, it improves paper-review scores by 7.0 percent over the strongest baseline and reports 25 percent higher post-training reasoning accuracy than Codex, with more complete evidence artifacts.

---

### 4. Same Answer, Different Evidence: Visual Dependence Rewards for Test-Time Reinforcement Learning
**Authors:** Zhen Zhang, Wenfang Sun, Cheng Li, Le Wu, Hefei Xu, Yingjun Du, Min Hou, Cees G. M. Snoek
**arXiv:** [arxiv.org/abs/2611.40308](https://arxiv.org/abs/2611.40308)
**Summary:** Visual-Dependence Reward augments answer-consensus test-time reinforcement learning by selectively occluding regions identified through each response's reasoning-token attention and measuring the resulting likelihood decrease. This rewards answers that actually depend on visual evidence without answer labels or region annotations, achieving the highest average benchmark score among evaluated methods on each of six backbones across eight benchmarks.

---

### 5. EmbodiEvo: Continual Experience Evolution for Self-Improving Embodied Agents
**Authors:** Zhifeng Gu, Ying Chen, Zhe Hu, Rui Jiang, Zhengjie Zhang, Lei Yi, Wenwei Zhang, Yixiao Ge, Bing Wang
**arXiv:** [arxiv.org/abs/2612.03276](https://arxiv.org/abs/2612.03276)
**Summary:** EmbodiEvo represents stored embodied-agent experiences and their dependencies in a Compositional Experience Graph, using execution feedback to revise both and compose paths between current and target states. It continually improves held-out task success and outperforms the strongest baselines by 9.0, 5.7, and 10.0 percent on EB-Habitat, EB-ALFRED, and EmbodiedCLBench respectively.

---

### 6. LoongForge-Embodied: A Unified Framework for Training Heterogeneous Embodied Models
**Authors:** LoongForge Team
**arXiv:** [arxiv.org/abs/2611.25460](https://arxiv.org/abs/2611.25460)
**Summary:** LoongForge-Embodied unifies heterogeneous vision-language-action and world-action model training through a native-PyTorch abstraction layer, reusable acceleration mechanisms, shared data infrastructure, and concurrent evaluation. Across representative models, hardware-aware optimizations including FP8 communication deliver 1.47 to 4.38 times higher end-to-end training throughput and 4.1 to 23.2 times faster evaluation than corresponding open-source baselines.

---

### 7. DDMD-V: Distilling Uniform Discrete Diffusion Models into a One-Step Video Generator
**Authors:** Jinbin Bai, Yuanzhi Zhu, Zheng Lu, Aosong Feng, Zijian Zhou, Jason Li, Ming-Hsuan Yang
**arXiv:** [arxiv.org/abs/2612.06298](https://arxiv.org/abs/2612.06298)
**Summary:** DDMD-V distills uniform discrete video diffusion into a one-step generator using on-policy distribution matching and spatiotemporal adversarial regularization. Its Mei student produces 49-frame videos in one forward pass, slightly exceeds the evaluated 50-step teacher's VBench score, and generates more than 50 frames per second with BF16 inference on one H200.

---

### 8. Complete3D: Unified 3D Scene Reconstruction and Completion
**Authors:** Zirui Wang, Weikai Huang, Jieyu Zhang, Xiang Li, James M. Rehg, Zhongzheng Ren
**arXiv:** [arxiv.org/abs/2612.03578](https://arxiv.org/abs/2612.03578)
**Summary:** Complete3D unifies reconstruction and completion by aligning multimodal evidence, preserving observation-supported geometry and appearance, and using privileged teacher-student adaptation for sparse captures. It improves observed-region accuracy and unobserved-region recall over GenRecon on ScanNet++ and Replica, turning incomplete captures into usable point-goal navigation environments.

---

### 9. Not All Tokens Are Worth Seeing: The Role of Background Tokens in Object-Centric Video Reasoning
**Authors:** Saman Motamed, Minghao Chen, Luc Van Gool, Iro Laina
**arXiv:** [arxiv.org/abs/2612.06293](https://arxiv.org/abs/2612.06293)
**Summary:** This study finds that object-centric video reasoning needs not only object tokens but also their surrounding halo, where vision encoders place additional object information. Its HaloTok pruning method preserves these regions and matches full-token models on synthetic and real-video evaluations while using about half the tokens and achieving up to twice the training speed.

---

### 10. SleepVLM: A Rule-Grounded Vision-Language Model for Auditable Sleep Staging
**Authors:** Guifeng Deng, Pan Wang, Mengfan Niu, Jiquan Wang, Shuying Rao, Junyi Xie, Xi'ang Chen, Sha Zhao, Gang Pan, Wanjun Guo, Jianjun Li, Tao Li, Haiteng Jiang
**arXiv:** [arxiv.org/abs/2603.26738](https://arxiv.org/abs/2603.26738)
**Summary:** SleepVLM performs sleep staging as visual reasoning over rendered polysomnography waveforms, producing a stage label, applicable American Academy of Sleep Medicine rules, and an auditable rationale. Two-stage training yields classification performance comparable to state-of-the-art methods across four test sets, while rule audits, expert reviews, and attention analyses support the rationales' grounding.

---

### 11. SkillVec: Extracting Composable Skills via Weight-Space Editing
**Authors:** Rituraj Sharma, Noah Provenzano, Tu Vu
**arXiv:** [arxiv.org/abs/2612.02295](https://arxiv.org/abs/2612.02295)
**Summary:** SkillVec extracts composable skill representations from independently trained LoRA adapters by removing sensitivity to common input directions and retaining consistently learned output directions when multiple runs are available. Across six skills and six open-weight language models, simple additive composition outperforms the strongest evaluated merging baseline by 9.2 points while retaining about 96 percent of base-model general knowledge and reasoning performance.

---

### 12. From Intervention to Skill: Evolving Small--large Language Model Collaboration
**Authors:** Zhenning Shi, Ran Wei, Ning Song, Yongqi Li
**arXiv:** [arxiv.org/abs/2612.05100](https://arxiv.org/abs/2612.05100)
**Summary:** Intervention-to-Skill converts execution-supported assistance from a larger language model into reusable procedural skills, allowing a smaller model's effective policy to improve while both acting models remain fixed. Across ALFWorld, WebShop, and ScienceWorld, it improves task quality over routing and skill-based baselines, with gains up to 27.1 score points and weighted token usage reductions up to 63.2 percent versus SkillGen.

---

### 13. IPE: Inverse Physics Engine for Video
**Authors:** Nuo Chen, Bangya Liu, Jian Zhang, Guandao Yang, Wuyang Chen, Atlas Wang, Leonidas Guibas, Gordon Wetzstein, Zhiwen Fan
**arXiv:** [arxiv.org/abs/2612.06280](https://arxiv.org/abs/2612.06280)
**Summary:** IPE recovers dense, pixel-aligned physical-property maps from real videos by combining an appearance prior and a motion-derived likelihood through Bayesian fusion in a shared latent space. Counterfactual mid-training isolates the contribution of physical attributes to motion, and the resulting network outperforms the strongest evaluated closed-source baseline on most real-world video benchmarks without fitting a simulator per scene.

---

### 14. Nostos: Towards Place Permanence in Interactive World Generation
**Authors:** Guoxi Huang
**arXiv:** [arxiv.org/abs/2612.04759](https://arxiv.org/abs/2612.04759)
**Summary:** Nostos adds view-aligned projective memory to streaming video diffusion transformers, retrieving and warping past views while separating persistent static structure from moving foreground actors. With only 0.115 percent additional trainable parameters, it substantially improves revisit fidelity on game and CARLA loops and generalizes to held-out first-person and single-image-initialized worlds.

---

### 15. Beyond Correspondence: Cross-View Robot State Geometric Similarity from VGGT-Ω
**Authors:** Tsun-Yi Yang, Ishan Khatri, Michael Arthur Leopold Pearce, Jarrod Lewis Williams, Thomas J. Cashman
**arXiv:** [arxiv.org/abs/2612.03699](https://arxiv.org/abs/2612.03699)
**Summary:** Learned perceptual geometric-state similarity uses a lightweight comparator over frozen VGGT-Ω features to measure fine-grained robot and scene configuration changes while resisting viewpoint and lighting variation. Controlled synthetic evaluations characterize its sensitivity, and it transfers zero-shot across robot recordings, camera views, scene appearances, and tasks beyond rigid-object manipulation.

---

### 16. Compiling Deterministic and Continuous Programs into Pretrained Transformer Weights
**Authors:** Mark Marosi
**arXiv:** [arxiv.org/abs/2612.04520](https://arxiv.org/abs/2612.04520)
**Summary:** This paper introduces a closed-form, zero-gradient method for embedding deterministic and continuous programs into calibration-inactive experts of pretrained sparse mixture-of-experts models without changing tensor shapes or major shared components. Experiments demonstrate executable circuits with small observed capability changes, while pruning and spectral analyses reveal detectable cold-expert payloads and more removal-resistant circuits entangled with active shared experts.

---

### 17. SPRINT: Scalable Private Retrieval with Indexed Neighbor Trees
**Authors:** Xuefeng Xu, Graham Cormode, Hakan Ferhatosmanoglu
**arXiv:** [arxiv.org/abs/2612.04567](https://arxiv.org/abs/2612.04567)
**Summary:** SPRINT enables private vector search by letting servers privately return fixed-size candidate sets while clients score them and choose subsequent retrieval steps without revealing query-dependent paths. A balanced hierarchy with private information retrieval provides progressive results, sublinear server computation, and batch sharing, improving measured accuracy-efficiency trade-offs over existing methods.

---

### 18. ARC3D: Agentic Reconstruction of Complete and Decomposable 3D Environments
**Authors:** Nicolás Ugrinovic, Xiaoxuan Ma, Takaaki Shiratori, Kris Kitani
**arXiv:** [arxiv.org/abs/2612.02599](https://arxiv.org/abs/2612.02599)
**Summary:** ARC3D uses an LLM-controlled build-audit-fix loop to reconstruct outdoor driving scenes from multi-view video and LiDAR as complete, separately editable object meshes defined by parametric specifications. Explicit physical and image-alignment checks guide revisions, and evaluations on augmented nuScenes, KITTI-360, and SS3DM show more complete geometry and better placement than evaluated reconstruction and coding-agent baselines.

---

### 19. Don't Test Where You Trained: Geographic Overlap Inflates End-to-End Driving Scores
**Authors:** Willi Poh, Kevin Rösch, Christoph Stiller
**arXiv:** [arxiv.org/abs/2611.28177](https://arxiv.org/abs/2611.28177)
**Summary:** This study finds that 89.6 percent of NAVSIMv1 test scenes lie within four meters of training scenes and introduces geographically disjoint splits to separate memorization from driving generalization. Tested sensor-based models lose 3.4 to 6.1 PDMS points on shared unseen evaluation scenes, and a geographic nuScenes split also sharply reduces mapping accuracy and degrades planning.

---

### 20. PhysGenHOI: Physics-Conditioned Hand-Object Interaction Video Generation
**Authors:** Binzhu Xie, Sicheng Zhang, Hao Xu, Donghao Zhou, Muzammal Naseer, Pheng-Ann Heng, Shi Qiu
**arXiv:** [arxiv.org/abs/2612.02329](https://arxiv.org/abs/2612.02329)
**Summary:** PhysGenHOI generates physically conditioned hand-object interaction videos using explicitly reasoned physics programs verified in simulation, fitted hand motions, and a physics-reward optimization of a pretrained video model. Across 300 configurations covering mass, friction, restitution, torque, and fragility, it improves physical consistency and visual realism and demonstrates aligned human-robot video generation for pick-and-place.
