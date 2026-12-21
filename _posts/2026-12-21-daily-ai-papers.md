---
title: "Daily AI Papers — December 21, 2026"
date: 2026-12-21
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-21/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - multimodal-reasoning
  - agent-training
  - 3d-reconstruction
---

### 1. Demystifying Thinking With Images
**Authors:** Bingyang Wang, Xinyan Velocity Yu, Yunjie Tian, Haozheng Luo, Di Fu, Nuno Vasconcelos, Yijiang Li
**arXiv:** [arxiv.org/abs/2612.12272](https://arxiv.org/abs/2612.12272)
**Summary:** Ablations across 13 benchmarks suggest that cropping helps vision-language models chiefly when the original input lacks detail, rather than serving as a general reasoning aid. Training models to ground regions only when more detail is needed reduced grounding with little or no loss of accuracy.

---

### 2. Delta3R: Delta Memory for Streaming 3D Reconstruction
**Authors:** Yang Liu, Zhenwei Wang, Yijia Guo, Pengfei Wang, Chenjie Cao, Junta Wu, Penghao Zhao, Jinhao Zhang, Junran Peng, Tengfei Wang, Chunchao Guo, Zhaoxiang Zhang
**arXiv:** [arxiv.org/abs/2612.31363](https://arxiv.org/abs/2612.31363)
**Summary:** Delta3R updates a fixed-size recurrent memory one video frame at a time to reconstruct geometry and camera poses as footage arrives. The authors report roughly 40% lower peak memory in the attention module than a token-wise alternative and better pose, depth, and point-cloud results on 119 scenes.

---

### 3. Recursive Task Evolution: Learner-Guided Task Construction for Terminal Agents
**Authors:** Derek Li, Shaopeng Guo, Chen Zhong, Zhenhang Weng, Siyu Qi, Qianyi Sun, Kaiyang Guo, Longfei Li, Yingxue Zhang, Feng Wen
**arXiv:** [arxiv.org/abs/2612.10994](https://arxiv.org/abs/2612.10994)
**Summary:** Recursive Task Evolution uses a terminal agent’s previous attempts to build training tasks around missed skills and difficult intermediate states. After two rounds of task construction and fine-tuning on 5,800 reviewed trajectories, Qwen3.5-27B’s pass@1 rose from 42.70% to 62.64% on Terminal-Bench 2.1.

---

### 4. Can Video Generation Models Really Learn to Reason?
**Authors:** Hongji Chen, Jingqi Tong, Hangcheng Li, Mingzhe Li, Yurong Mou, Yongzhuo Yang, Haowei Zhang, Zile Wang, Zhide Xie, Shenling Qiu, Ke Chen, Xiaomeng Hu, Chenglin Li, Shihan Dou, Hokin Deng, Yining Zheng, Tsung-Yi Ho, Jun Zhao, Xinchi Chen
**arXiv:** [arxiv.org/abs/2612.19990](https://arxiv.org/abs/2612.19990)
**Summary:** VideoGym tests whether video generators can transfer visual reasoning beyond the patterns they saw during training. Post-training improved familiar tasks, but the tested models scored near zero on unseen tasks and new combinations of rules they could solve individually.

---

### 5. TwinEnv-Bench: Beyond Greenhouse Sandboxes via Counterfactual Evaluation of Reactive and Proactive Environment Adaptation in Software Agents
**Authors:** Hengjie Zhu, Yongxin Wang, Dayan Wu, Jingxuan Yu, Sijia Yao, Siyuan Liu, Peng Fu, Zheng Lin, Weiping Wang, Ruqian Shi, Sicheng Zhou, Zhiyong Cao
**arXiv:** [arxiv.org/abs/2612.28863](https://arxiv.org/abs/2612.28863)
**Summary:** TwinEnv-Bench evaluates the same software tasks in paired Linux environments that differ in one condition. Across nine models, first-attempt success fell from 99.0% on baseline environments to 48.3% on shifted ones, and generic preflight prompts did not close the gap.

---

### 6. Web2LongTraj: Scaling Long-Horizon Agent Trajectories from Natural Web Corpora for Mid-Training
**Authors:** Weize Liu, Yunhao Wang, Zongxia Li, Chen Qian, Chengcheng Xu, Jiangtao Guan, Feng Zhang
**arXiv:** [arxiv.org/abs/2612.29491](https://arxiv.org/abs/2612.29491)
**Summary:** Web2LongTraj mines existing web records for multistep work and builds 10.6 billion tokens of long-horizon training trajectories without creating new task environments. On Olmo-3-7B, it improved eight agent benchmarks by an average of 4.7 points under Instruct fine-tuning and 9.9 points under Think fine-tuning versus equal-budget baselines.

---

### 7. PrimePCB: Can Autonomous Agents Achieve Physical Design Closure for Circuit Boards?
**Authors:** Shangxu Ren, Qiguang Chen, Yao Lai, Jinhao Liu, Liangbo Lei, Ethan Qin, Carl Che, Fanqing Meng, Mengkang Hu
**arXiv:** [arxiv.org/abs/2612.31262](https://arxiv.org/abs/2612.31262)
**Summary:** PrimePCB asks agents to place and route boards from open-hardware designs and checks manufacturability, electrical behavior, enclosure fit, and layout quality together. Across 16 systems, 17.2% of trials succeeded, and 44.1% of boards that passed 2D manufacturing checks still failed physical requirements.

---

### 8. WorldMirror 3: Scalable Feed-Forward 3D Reconstruction with Geometry-Aware Sparse Attention
**Authors:** Pengfei Wang, Zhenwei Wang, Yijia Guo, Yang Liu, Hao Yu, Junta Wu, Penghao Zhao, Jinhao Zhang, Tengfei Wang, Lei Zhang, Chunchao Guo
**arXiv:** [arxiv.org/abs/2612.30758](https://arxiv.org/abs/2612.30758)
**Summary:** WorldMirror 3 uses intermediate geometry predictions to restrict late-layer attention to nearby points in 3D, cutting the cost of feed-forward reconstruction. The authors report 4.5 times the speed of VGGT at 600 frames and reconstruction beyond 2,000 frames on one GPU.

---

### 9. Native-RUA: Learning to Use Robots Beyond Action Policies
**Authors:** Zidong Wang, Bolun Wang, Zile Wang, Runjia Qian, Guanjie Chen, Fan Xie, Xiaoyang Tang, Yaokun Li, Yuhan Zhou, Xingyu Lai, Zeyu Lu, Xiangyuan Xue, Fan Wu, Yunyi Li, Zexiang Liu, Fei Kang, Mengyin An, Yaohui Wang, Wanli Ouyang, Yang Liu, Yangguang Li
**arXiv:** [arxiv.org/abs/2612.28879](https://arxiv.org/abs/2612.28879)
**Summary:** Native-RUA trains an open-weight vision-language model to propose robot subgoals using camera images, robot state, and calibrated 3D coordinates. The 9B model averaged 84.4% success across three LIBERO benchmark suites, and the authors demonstrated the system on physical dual-arm hardware.

---

### 10. PITA: Unified Multimodal Flow Modeling in Raw Pixel Space
**Authors:** Yi Zhang, Run Luo, Xiaohao Liu, Jiaheng Wei, Lu Wang, Xiaobo Xia
**arXiv:** [arxiv.org/abs/2612.30448](https://arxiv.org/abs/2612.30448)
**Summary:** PITA uses a single flow-matching Transformer for image generation and visual understanding directly in pixel space, without an external visual codec at inference. On one GPU, it ran 1.6 times faster for generation and 6.5 times faster for visual question answering than JUICE-2B in the authors’ tests.

---

### 11. LQ-Molecule: Modeling all-atom biomolecular dynamics
**Authors:** Yi Wang, Xincheng Zeng, Sihao Yuan, Shimian Li, Tianyu Zhao, Yilin Han, Zhixiang Ren
**arXiv:** [arxiv.org/abs/2612.11317](https://arxiv.org/abs/2612.11317)
**Summary:** LQ-Molecule is a generative model that predicts how proteins, protein-ligand complexes, and nucleic acids move at all-atom resolution. Across five benchmarks covering 262 systems, the authors report improved modeling of conformational distributions, temporal correlations, and local geometry compared with existing approaches.

---

### 12. vHarness: Formally Verifying AI Agent Harnesses via a Microkernel Architecture
**Authors:** Hengbin Zhang, Dong Du, Erhu Feng, Ming Fu, Yubin Xia, Haibo Chen
**arXiv:** [arxiv.org/abs/2612.20556](https://arxiv.org/abs/2612.20556)
**Summary:** vHarness isolates asynchronous control logic in a small, formally verified kernel so tool results and cancellations are handled safely. Integrations with two existing agent harnesses passed all 17,719 upstream tests and blocked all 63 evaluated failure scenarios.

---

### 13. Can Weight-Space Programming Replace GRPO for LLM Post-Training?
**Authors:** Kuiye Ding, Zhen Huang, Han Chen, Ying Zhang, Lu Qin, Hanchen Wang
**arXiv:** [arxiv.org/abs/2612.25872](https://arxiv.org/abs/2612.25872)
**Summary:** A matched comparison across four reasoning benchmarks finds that direct weight edits mainly recover answers that would otherwise be truncated or misparsed. On questions whose original answers already parsed, weight-space programming improved just one of 20 settings, while GRPO improved 12.

---

### 14. CoTWatch: Activation Oracles as Chain-of-Thought Monitors
**Authors:** Danial Namazifard, Peter Schneider-Kamp, Lukas Galke Poech
**arXiv:** [arxiv.org/abs/2612.30946](https://arxiv.org/abs/2612.30946)
**Summary:** CoTWatch benchmarks activation-based monitors across seven tasks, including a multilingual split. Its trained monitor surpassed a transcript monitor given the same portion of the reasoning trace, but not one given the full trace.

---

### 15. Weight Averaging Silently Drops Exclusive Knowledge: Retention and Allocation in Language Model Merging
**Authors:** Jinyu Tian
**arXiv:** [arxiv.org/abs/2612.30467](https://arxiv.org/abs/2612.30467)
**Summary:** Weight averaging can improve aggregate scores while erasing facts learned by only one of the parent models. In the authors’ controlled experiments, exposing both branches to a fact during training substantially improved the chance that it survived the merge.

---

### 16. SelfLoop-RL: Separating Accuracy Gains from Token Savings in Looped Language Models
**Authors:** Ming Xu, Yiding Sun, Lingxiang Hu, Linfang Shang, Ning Zheng, Wei Xu
**arXiv:** [arxiv.org/abs/2612.28220](https://arxiv.org/abs/2612.28220)
**Summary:** SelfLoop-RL rewards shorter verified solutions and finds that the questions driving accuracy gains are largely different from those driving token savings. On MATH-500 at a 16,384-token budget, the trained model used 31.7% fewer tokens but scored 1.8 points lower.

---

### 17. ActionMeshV2: Self-Supervised 3D Shape Factorization for Long 4D Generation
**Authors:** Remy Sabathier, David Novotny, Niloy J. Mitra, Tom Monnier
**arXiv:** [arxiv.org/abs/2612.29558](https://arxiv.org/abs/2612.29558)
**Summary:** ActionMeshV2 keeps a 3D asset’s shape fixed and generates motion with a compact set of deformation nodes, so the same model can animate meshes and 3D Gaussians. On ActionBench, it outperformed prior work for both representations and ran 11 times faster than the original ActionMesh end to end.

---

### 18. Cloning Atari Worlds: Learning Games in the Weights
**Authors:** Zaishuo Xia, Shawheen Naderi, Weyl Lu, Yubei Chen
**arXiv:** [arxiv.org/abs/2612.13841](https://arxiv.org/abs/2612.13841)
**Summary:** Claws learns to simulate Atari games from interaction data and reproduced 93.4% of complete test episodes without a state error across 26 games. Agents trained entirely in the learned simulators matched the performance of agents trained in the original games.

---

### 19. Accounting for Seed Noise in Language Model Pretraining: From Checkpoint Spread to Proxy Recipe Rankings
**Authors:** Jinyu Tian
**arXiv:** [arxiv.org/abs/2612.30317](https://arxiv.org/abs/2612.30317)
**Summary:** This study shows why checkpoint variation within one pretraining run cannot stand in for variance across random seeds. It proposes multi-seed experiments and statistical tests for judging whether recipe rankings from smaller proxy runs are likely to transfer.

---

### 20. Uni-MapX: Metric Point Clouds as Shared State for Robot-Use Agents
**Authors:** Zhaolin Sun, Fengyu Yang, Sifan Zhou, Ziyao Zeng, Zhi Tao, Zequn Qin, Hanbin Zhao, Hui Qian, Alex Wong
**arXiv:** [arxiv.org/abs/2612.22483](https://arxiv.org/abs/2612.22483)
**Summary:** Uni-MapX builds a metric 3D point cloud from a moving RGB wrist camera and shares it across perception, planning, and robot control. The authors report 98.7% success on RoboDojo Agent tasks for their best tested configuration, without task-specific training.
