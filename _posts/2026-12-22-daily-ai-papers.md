---
title: "Daily AI Papers — December 22, 2026"
date: 2026-12-22
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-22/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - agent-evaluation
  - robot-manipulation
  - spatial-intelligence
---

### 1. Self-Managing Agent Teams Achieve Collective Intelligence
**Authors:** Xinglang Zhang, Hang Li, Donglin Bai, Yiqiu Guo, Xueting Han, Jing Bai
**arXiv:** [arxiv.org/abs/2612.34628](https://arxiv.org/abs/2612.34628)
**Summary:** Self-Managing Agent Teams lets language-model agents collectively manage team membership and curate shared context instead of relying on a central orchestrator. On ProgramBench the authors report an 8.9-point improvement over a 32-agent baseline at 43% lower cost.

---

### 2. CyberPlayground: A Controllable Benchmark for Repository-Level Agentic Vulnerability Discovery
**Authors:** Yiyang Chen, Longfei Chen, Junjie Li, Zihan Wang, Keyun Luo, Jiaming Wang, Long Wang, XiaoFeng Wang, Chao Zhang
**arXiv:** [arxiv.org/abs/2612.18102](https://arxiv.org/abs/2612.18102)
**Summary:** CyberPlayground benchmarks software-auditing agents with 178 tasks and 501 synthetic vulnerabilities across 90 open-source projects. The strongest of nine evaluated models reached 61.7% verified recall, leaving many seeded issues undetected.

---

### 3. Ichnia: From General to Medical Deep Research
**Authors:** The Ichnia Project Team
**arXiv:** [arxiv.org/abs/2612.34550](https://arxiv.org/abs/2612.34550)
**Summary:** Ichnia introduces general and medical research agents that track competing answers, supporting and conflicting evidence, and open questions as they search. The medical variant received specialized evidence-synthesis training and outscored two of three larger open-weight models on each of two guideline benchmarks.

---

### 4. Keep Moving, Robot
**Authors:** Shihua Zhang, Zhenxiong Tan, Shizun Wang, Qiuhong Shen, Xinchao Wang
**arXiv:** [arxiv.org/abs/2612.35234](https://arxiv.org/abs/2612.35234)
**Summary:** AsyncRUA forecasts a robot’s next command during its current motion, corrects the forecast using fresh observations, and blends motion between targets. Across three LIBERO benchmark variants, it moved faster and more smoothly while maintaining comparable success rates.

---

### 5. Hidden Positives: Why Code Retrieval Benchmarks Underestimate Model Quality
**Authors:** Maria Ivanova, Vitaly Kadulin, Dmitrii Babaev
**arXiv:** [arxiv.org/abs/2612.33656](https://arxiv.org/abs/2612.33656)
**Summary:** An audit of six code-retrieval benchmarks found that original labels omitted 58.9% to 92.6% of candidates judged relevant by GPT-5.4. Using a consistent judging protocol and a dataset of 193 million text–code pairs, the authors trained a 0.5B model that beat the evaluated prior open models of up to 8B on average MRR@10.

---

### 6. CoSiT: Construct, Simulate, and Transfer for Real-to-Sim-to-Real Robot Manipulation
**Authors:** Yongwei Chen, Zexin He, Zhi Hou, Xingang Pan
**arXiv:** [arxiv.org/abs/2612.34071](https://arxiv.org/abs/2612.34071)
**Summary:** CoSiT reconstructs a scene from real observations and combines physics simulation with photorealistic video rendering so a robot policy can learn from trial records. Across four real-robot tasks, providing those records to the same policy reduced action segments by 62.0% and active execution time by 39.7%.

---

### 7. LLScenes: A Dataset of High-Fidelity 3D Scenes Modeled Agentically from Real-World Scans
**Authors:** Yuheng Liu, Yuelin Xin, Baihan Yang, Chen Wang, Xin Lin, Tiexin Li, Xinke Li
**arXiv:** [arxiv.org/abs/2612.34577](https://arxiv.org/abs/2612.34577)
**Summary:** LLScenes releases 2,000 editable Blender scenes reconstructed from captured indoor and outdoor environments. A coding agent iterates against the original camera views, and manual review precedes release of projects that retain geometry, materials, lighting, and camera trajectories.

---

### 8. SwiftWAM: Rolling Multi-Horizon Latent World-Action Models from Scratch for Real-Time Manipulation
**Authors:** Hao Chen, Guodong Lv, Kewei Zhang, Wenbo Huang, Yintianrun Zhang, Daquan Zhou
**arXiv:** [arxiv.org/abs/2612.29342](https://arxiv.org/abs/2612.29342)
**Summary:** SwiftWAM trains a compact world-action model from scratch that updates short- and long-horizon plans together while using only the near-term plan to control the robot. The authors report that an asynchronous 0.63B version ran closed-loop at 15–30 Hz on one RTX 4090.

---

### 9. Spatial Intelligence: Foundations, Architectures, Methodologies, Applications and Challenges
**Authors:** Shengqiong Wu, Yu Zhao, Tianjie Ju, Jundong Xu, Bobo Li, Jingkang Yang, Shulin Tian, Daoan Zhang, Yanguang Zhao, Xuan Ju, Haoyu Zhao, Yuchen Zhou, Xiangtai Li, Zhedong Zheng, Joy Hsu, Xin Kong, Ruining Li, Cheng Zhang, Chengzu Li, Jiafei Duan, Yu Bryan Zhou, Kenneth Li, Chuanxia Zheng, Lei Cui, Furu Wei, Elisa Ricci, Nanyun Peng, Paul Pu Liang, Ziwei Liu, Heng Ji, Steven K. Feiner, Kai-Wei Chang, Jianfei Cai, Jiebo Luo, Yong Jae Lee, Nicu Sebe, Andrew J. Davison, Ming-Hsuan Yang, Hao Fei
**arXiv:** [arxiv.org/abs/2612.31362](https://arxiv.org/abs/2612.31362)
**Summary:** This handbook surveys how AI systems represent, perceive, reason about, and generate spatial information across modalities. It connects these methods to robotics, extended reality, and geospatial systems, and identifies open questions in benchmarking and deployment.

---

### 10. MiaodaBench: Benchmarking End-to-End Application Construction
**Authors:** Daxiang Dong, Haoran Wang, Chunhua Luo, Haifeng Zhang, Yuxuan Li, Hengshan Liu, Xiao Su, Wenyu Zhang, Lun Tian, Mingyang Dai, Longwei Li, Cheng Ju, Wei Tang, Guqi Peng, Guangxiang Zhu, Jianmin Wu
**arXiv:** [arxiv.org/abs/2612.32326](https://arxiv.org/abs/2612.32326)
**Summary:** MiaodaBench uses 184 anonymized app requests to test whether coding agents deliver applications that work and look good, scoring usability and aesthetics separately. Different models led on different measures, and performance dropped sharply on the hardest tasks.

---

### 11. Intellect-4
**Authors:** Prime Intellect Team, Konstantin Ntounas, Mika Senghaas, Daniel Auras, Phi Nguyen, Fares Obeid, Garrett Goon, Florian Brand, Seth Karten, Sebastian Müller, Elie Bakouch, Mario Sieg, Alex Zhang, Radhika Gaonkar, Eli Gottlieb, Kyle Wong, Parker Pettit, Anirudh Ravichandran, Brendan Rappazzo, Ilija Lichkovski, Hubert Pyskło, Christian Reetz, Will Brown, Damian Barabonkov, Stu Cao, Andrew Kirillov, Simon Kirsten, Aiman Ismail, Sai Krishna, Scott Cabrinha, Minh Hoang, Kevin Thomas, Chi McIsaac, Jannik Straube, Johannes Hagemann, Vincent Weisser, Sami Jaghouar
**arXiv:** [arxiv.org/abs/2612.35428](https://arxiv.org/abs/2612.35428)
**Summary:** INTELLECT-4 is a 284B mixture-of-experts model post-trained alongside an agent harness that supports persistent code execution and sub-agent delegation. The authors report that it outperformed a model post-trained from the same base on 13 of 14 agentic suites and that its native harness improved the trade-off between pass rate and cost.

---

### 12. ProgramBench Pro: Can Coding Agents Rebuild Real-World GUI Applications?
**Authors:** Deyao Hong, Yixuan Shi, Yuchun Chen, Jiayi Jiang, Chengxing Xie, Wenyi Li, Zheng Jiang, Erle Zhu, Junxiao Yang, Bo Zhang, Mingyu Su, Mingju Gao, Yizhe Chi, Xiangyang Wang, Youjie Zheng, Kaicheng Yang, Tianwei Luo, Xinyu Liu, Hengchang Liu, Junhao Wang, Yuchen Fan, Bingxiang He, Cheng Qian, Shulin Tian, Sitian Tu, Haonian Ji, Huichi Zhou, Mengyue Yang, Lingrui Mei, Huaxiu Yao, Kaisen Yang, Calvin Xiao, Huan-ang Gao
**arXiv:** [arxiv.org/abs/2612.33947](https://arxiv.org/abs/2612.33947)
**Summary:** ProgramBench Pro gives coding agents eight hours to independently rebuild one of 37 mature applications by interacting with the reference program without seeing its source. The best evaluated configuration scored 69.1, and seven of the 11 models scored below 35 even at their best settings.

---

### 13. RealQ-Bench: Evaluating AI Agents on Core Tasks for Autonomous Quantum Laboratories
**Authors:** Xuanhe Zhou, Tianjie Hu, Xusheng Xu, Xiaoxiao Hu, Yukai Wu, Ding Wang, Buke Hu, Hongxu Liu, Jianqiao Deng, Hongtao Xue, Runqing Zhang, Zhixin Cui, Mingyu Gao, Nuozhou Fang, Shixuan Zhu, Jiaxin Tian, Fan Wu, Hongbin Liu, Zhenghao Fang, Gui-Lu Long
**arXiv:** [arxiv.org/abs/2612.34082](https://arxiv.org/abs/2612.34082)
**Summary:** RealQ-Bench tests agents on 20 simulated and hardware-oriented quantum lab workflows, from circuit compilation to estimating physical quantities from measurements. Even the strongest configuration on the inference tasks averaged only 0.2393, highlighting a gap between compilation and interpreting experiments.

---

### 14. Datum: A Simple yet Surprisingly Strong Baseline for Native Robot-Use Agents
**Authors:** Chubin Zhang, Zhibin Wang, He Zhu, Xingrui Yu, Yikai Zhao, Yuhan Chen, Bo An, Lingkai Kong
**arXiv:** [arxiv.org/abs/2612.35146](https://arxiv.org/abs/2612.35146)
**Summary:** Datum fine-tunes small vision-language robot agents on scripted simulator demonstrations without human demonstrations or a stronger teacher model. Its 4B model nearly matched a 27B baseline on LIBERO with about one eight-hundred-eightieth of the estimated benchmark training compute, and further online reinforcement learning raised success to 80.6%.

---

### 15. Privacy-Preserving Video Understanding with Small Vision-Language Models
**Authors:** Carlos Hinojosa, Jhon Lopez, Bernard Ghanem
**arXiv:** [arxiv.org/abs/2612.08468](https://arxiv.org/abs/2612.08468)
**Summary:** The authors train an on-device encoder to suppress identity and recording links in video embeddings while allowing a cloud model to answer approved action and object questions. On Toyota Smarthome, clip re-identification dropped from 0.840 to 0.310 while action accuracy changed from 0.636 to 0.626.

---

### 16. Riemann-8K: Mining a Riemann Hypothesis Formalization for High-Quality Verified Training Data
**Authors:** Lai Wei, Xiangyu Zou, Linghe Kong, Weiran Huang
**arXiv:** [arxiv.org/abs/2612.32252](https://arxiv.org/abs/2612.32252)
**Summary:** Riemann-8K turns intermediate proof states from a Lean formalization into 8,058 demonstrations whose proposed answers are verified in Lean. After fine-tuning, all three tested models solved more problems in one attempt across four benchmarks than they had in four attempts before training.

---

### 17. Mind the Gap: Unraveling Cross-Modal Interference and Evidence Attribution in Omni Models
**Authors:** Wenxu Jia, Zihan Zhang, Yongbo He, Yihang Zhang, Linjun Li, Wenshi Chen, Tao Jin
**arXiv:** [arxiv.org/abs/2612.19105](https://arxiv.org/abs/2612.19105)
**Summary:** OEABench contains 5,154 questions designed to isolate how omni models combine or confuse evidence from images, speech, non-speech audio, and vocal cues. Evaluation of 17 models, including tests with evidence removed or misleading text added, exposed failures hidden by aggregate audiovisual scores.

---

### 18. SyncStream: Implicit Two-View Video Streaming
**Authors:** Edward Bartrum, Wonbong Jang, Iasonas Kokkinos, Jong Chul Ye
**arXiv:** [arxiv.org/abs/2612.35477](https://arxiv.org/abs/2612.35477)
**Summary:** SyncStream jointly streams two synchronized views for text-to-video generation or video re-angling without reconstructing scene geometry at inference. In a fixed-camera test, it produced an 81-frame video 24 times faster than its teacher while reducing relative pose error.

---

### 19. Solving Tasks or Building Spaghetti Repositories? SpaghettiCodeBench: Benchmarking Repository Maintainability Beyond Task Completion
**Authors:** Qiliang Liang, Jianyong Xia, Kewen Zhu, Zhihao Li, Zhong Liang, Zongchao Chen, Ran Le, Yang Song, Tao Zhang, Yunfang Wu, Yang Liu
**arXiv:** [arxiv.org/abs/2612.25624](https://arxiv.org/abs/2612.25624)
**Summary:** SpaghettiCodeBench measures maintainability by asking one agent to build a repository and a separate agent to make later changes under a fixed budget. Across 10 builders, later maintenance succeeded in 50.3% to 74.7% of cases versus 93.3% for clean references, and successful edits used up to 1.95 times as many tokens.

---

### 20. Waifu2D: We Animate Illustrations For You
**Authors:** Hanke Chen, Bo Zhu
**arXiv:** [arxiv.org/abs/2612.20310](https://arxiv.org/abs/2612.20310)
**Summary:** Waifu2D turns a single illustration into an interactive 2D character by using generated video as a motion reference and constructing editable textures and a rig. The resulting character runs in real time and can respond to inputs such as face capture instead of just replaying a fixed clip.
