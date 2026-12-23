---
title: "Daily AI Papers — December 23, 2026"
date: 2026-12-23
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-23/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - computer-use-agents
  - robot-manipulation
  - video-generation
---

### 1. WorkX: A Privacy-first and Cost-efficient AI Assistant
**Authors:** DreamX Team, Yong Wang, Xiangxiang Chu, Ziyu Ma, Bin He, Xuecai Hu, Renda Li, Yiming Hu, Hailang Huang, Fei Wei, Guangchao Guo, Zhihao Chen, Yongjia Yu, Tongwen Huang
**arXiv:** [arxiv.org/abs/2612.36899](https://arxiv.org/abs/2612.36899)
**Summary:** WorkX routes desktop-agent turns between local and cloud models according to reasoning complexity and expected tool use while keeping a shared execution history. Across nine simulated conversations, the hybrid setup used 42.61% fewer cloud tokens and cut estimated API charges by 38.05%, but its mean composite score fell from 95.53 to 86.44.

---

### 2. MiniSkydive: Exploring Open-Source Full-Duplex Agents for Real-Time Computer Use and Interaction
**Authors:** Chang Nie, Xiaoyu Liu, Yuhao Ji, Shaoqi Dong, Yuxuan Du, Chaoyou Fu
**arXiv:** [arxiv.org/abs/2612.35593](https://arxiv.org/abs/2612.35593)
**Summary:** MiniSkydive separates continuous audiovisual perception from desktop actions so users can interrupt it mid-task, and it switches between fast control and slower planning over shared context. The authors report that it matched deliberative agents on OSWorld-Verified with 18.4% fewer steps.

---

### 3. Do as SIMON Says: Agentic Self-Improving Motion Synthesis for Humanoid Robots
**Authors:** Runpei Dong, Xialin He, Saurabh Gupta, C. Karen Liu
**arXiv:** [arxiv.org/abs/2612.35514](https://arxiv.org/abs/2612.35514)
**Summary:** SIMON generates whole-body motion as editable code, checks execution with a robot motion tracker, and reuses lessons from failures without changing model weights. The authors report success on 98.4% of 1,856 simulated scenes in one session and on 53 of 60 real trials using skills compiled for sim-to-real transfer.

---

### 4. AstraBrain-Agent: Real-Time Agentic Robotics for Concurrent Human Interaction and Standing Roles
**Authors:** Wei Wang, Xinchen Yu, Junchen Zhu, Chunze Lin, Qing Luan, Li Yi
**arXiv:** [arxiv.org/abs/2612.30173](https://arxiv.org/abs/2612.30173)
**Summary:** AstraBrain-Agent separates live conversation and safety stops from slower planning for ongoing robot duties such as greeting and guiding visitors. In extended on-robot runs, the authors observed no increase in foreground interaction latency while the robot reasoned in the background.

---

### 5. Nested-MoE: Learning a Model Family Across Memory Budgets from One Pretrained MoE
**Authors:** Chongjun Tu, Wei Cheng, Peng Ye, Yicheng Rong, Gang Yu, Difan Zou, Tao Chen
**arXiv:** [arxiv.org/abs/2612.37744](https://arxiv.org/abs/2612.37744)
**Summary:** Nested-MoE adapts one pretrained mixture-of-experts checkpoint into nested variants that keep experts intact and fit different memory budgets. At half capacity, its Qwen3.5-35B-A3B variant retained 97.1% of teacher accuracy while using 45.9% less BF16 weight memory.

---

### 6. Looping Can Improve LLM Self-Assessment
**Authors:** Shiyu Ni, Minghao Tang, Sunhao Dai, Jiafeng Guo, Keping Bi
**arXiv:** [arxiv.org/abs/2612.36998](https://arxiv.org/abs/2612.36998)
**Summary:** The authors compare increasing a language model's internal recurrent computation with generating longer chains of explicit reasoning across six benchmarks. More recurrence generally improved accuracy and calibration by reducing confidence in wrong answers, although the model remained overconfident overall.

---

### 7. BeyondDRC: Stress-Testing LLM Agents Against Human Experts in Analog IC Layout
**Authors:** Xintian Li, Zhishuai Zhang, Lu Jie
**arXiv:** [arxiv.org/abs/2612.35410](https://arxiv.org/abs/2612.35410)
**Summary:** BeyondDRC compares LLM-generated analog chip layouts with human expert layouts on 30 circuits using physical stress tests beyond basic design checks. Among agent layouts that passed basic verification, 94.5% trailed the human layout on at least one stress test.

---

### 8. AlienLab: Discovering Counterfactual Scientific Laws through Visually Grounded Experimentation
**Authors:** Wangyu Feng, Ziyu Chen, Zheyuan Yang, Caiyu Qu, Justice Ou, Arman Cohan, Yilun Zhao
**arXiv:** [arxiv.org/abs/2612.37602](https://arxiv.org/abs/2612.37602)
**Summary:** AlienLab puts agents in 348 simulated labs with altered laws and requires both experimental evidence and accurate predictions on held-out tests. Of 20 models evaluated, the strongest proprietary model completed 80.2% of instances and the strongest open-weight model completed 14.7%.

---

### 9. RwR: Reconstructing High-Resolution Features without Reconstruction Loss
**Authors:** MinKyu Lee, Eunseo Koh, Kangmin Seo, Hyun-Cheol Kim, Hyon-Gon Choo, Jae-Pil Heo
**arXiv:** [arxiv.org/abs/2612.36271](https://arxiv.org/abs/2612.36271)
**Summary:** RwR trains vision feature upsamplers to match aggregation kernels derived from affinities between high- and low-resolution features rather than only matching reconstructed outputs. The authors report improved transfer across vision foundation models, with the learned kernels favoring semantically related regions over appearance or proximity shortcuts.

---

### 10. AuroRUA: Training VLMs into Open-Source Robot-Use Agents with Reflective Fine-Tuning
**Authors:** Rui Li, Zexin He, Chengkai Jin, Zhi Hou, Xingang Pan
**arXiv:** [arxiv.org/abs/2612.31345](https://arxiv.org/abs/2612.31345)
**Summary:** AuroRUA trains an open robot-use agent by restarting exploration at the step that caused a failure and learning from guided recovery attempts. Trained in simulation with one Franka arm, it achieved 80.9% success across the four LIBERO-PRO suites and transferred to unseen real-world single-arm and bimanual setups.

---

### 11. States Before Pixels: Large-scale Text-to-Video Generation in Representation Space
**Authors:** Tianxing Wu, Yuanzheng Ci, Kaixin Ding, Xin Tao, Pengfei Wan, Ziwei Liu
**arXiv:** [arxiv.org/abs/2612.35523](https://arxiv.org/abs/2612.35523)
**Summary:** WorldFlow generates latent video states in a pretrained V-JEPA representation before rendering them into pixels with a second model. The same states can render aligned RGB video, depth, optical flow, segmentation, and human pose.

---

### 12. VOVR: Effective Vision-Only Video Restoration
**Authors:** Yujing Sun, Rongyuan Wu, Lingchen Sun, Shuaizheng Liu, Zhengqiang Zhang, Lei Zhang
**arXiv:** [arxiv.org/abs/2612.37737](https://arxiv.org/abs/2612.37737)
**Summary:** VOVR trains a generative video restoration model on visual data alone and uses motion cues from degraded inputs to keep the output tied to the source. The authors report temporally coherent, detailed restoration with one inference step.

---

### 13. Scene-to-Scene Translation in 3D with Video Generative Priors
**Authors:** Yuheng Liu, Xinke Li, Lingxiao Li, Ning Yu, Xiaohui Xie, Paul Debevec, Roshni Cooper, Yiwei Zhao
**arXiv:** [arxiv.org/abs/2612.36757](https://arxiv.org/abs/2612.36757)
**Summary:** S2S3D edits a few anchor views of a 3D scene, then uses a video generative model to propagate the changes across viewpoints while maintaining a shared Gaussian scene. The authors report results competitive with specialized methods across stylization, interior redesign, environmental edits, and relighting without task-specific retraining.

---

### 14. ProxyEditor: Learning Task-Agnostic Video Editing via Edit-Local Executable 3D Proxies
**Authors:** Yuanhong Zheng, Boyang Xia, Rui Wang, Ruichuan An, Jungang Li, Shujie Li, Yifan Zhang, Siyi Qian, Yuanxing Zhang, Wentao Zhang
**arXiv:** [arxiv.org/abs/2612.10888](https://arxiv.org/abs/2612.10888)
**Summary:** ProxyEditor plans an edit with a lightweight executable 3D proxy for only the changed part of the scene, then uses a video generator to render the result. The authors report over 20-fold lower proxy cost than full-scene reconstruction and a 27.2% overall gain over the underlying open-weight editor on OmniEdit-Bench.

---

### 15. Whole-Body Coordination in Mobile Manipulation: When, How, and to What End?
**Authors:** Douyu Wu, Yinghua Hong, Gengxiong Zhuang, Zhixu Yue, Zhiyuan Zhu, Hong-Wei Ding, Ji Wu, Xirui Li, Shu Han, Fengyuan Yang, Jinli Liao, Luying Huang, Qingqiu Huang, Tong Wu, Gui-Song Xia, Xiaoqing Ye
**arXiv:** [arxiv.org/abs/2612.37522](https://arxiv.org/abs/2612.37522)
**Summary:** This survey compares how wheeled, legged, and hybrid robots divide whole-body mobile manipulation among planning, acting, and low-level control. It argues that task success alone cannot distinguish good starting position from active body adjustment or recovery after disturbances.

---

### 16. Exploiting Complementary Item Information for Generative Recommendation
**Authors:** Zhongjin Zhang, Cong Fu, Jiazhi Xia
**arXiv:** [arxiv.org/abs/2612.35385](https://arxiv.org/abs/2612.35385)
**Summary:** CVGR² combines multiple discrete item-code views with dense item features and trains complementary predictors before fusing them for recommendation and reranking. Across ten public datasets, the authors report a 23.06% mean Recall@10 improvement over the strongest baseline.

---

### 17. Benchmarking Multi-Teacher On-Policy Distillation for Practical Capability Consolidation
**Authors:** Linhao Zhong, Huanyi Zheng, Liyang Li, Xuehao Wang, Duochao Shi, Haokai Zhang, Jiuhe Shu, Xiaoman Li, Hao Chen, Jingdong Chen, Chunhua Shen
**arXiv:** [arxiv.org/abs/2612.36522](https://arxiv.org/abs/2612.36522)
**Summary:** This benchmark compares ten ways to consolidate specialist teachers into one language-model student across six domains and three model sizes. Standard approaches came close to the combined teacher reference, but similar final scores concealed large differences in convergence, stability, cost, and multi-turn agent performance.

---

### 18. Understanding the "Recursive" in Recursive Self-Improvement: Lessons from Automated Kernel Optimization
**Authors:** Chenxu Zhang, Jianchao Tan, Jiayu Qin, Pingwei Sun, Zixu Jiang, Yuxuan Sun, Haolin Chu, Jiacheng Li, Qunchao Lin, Tao Zhang, Shipeng Bai, Chao Zhang, Kefeng Zhang, Yuchen Xie, Xunliang Cai
**arXiv:** [arxiv.org/abs/2612.33075](https://arxiv.org/abs/2612.33075)
**Summary:** RSI-Kernel separates refining an accelerator kernel from learning reusable rules that guide future searches. The authors report gains on a held-out fused operator and found that reusing a learned search policy beat starting from scratch in a controlled convolution run while using fewer tokens.

---

### 19. Video-CER: Annotation-Free Grounded Video Understanding via Counterfactual Evidence Rewards
**Authors:** Yeyao Tao, Liaoyaqi Wang, Elias Stengel-Eskin, Hong Xu
**arXiv:** [arxiv.org/abs/2612.16076](https://arxiv.org/abs/2612.16076)
**Summary:** Video-CER trains a video question-answering model to cite time segments using rewards for evidence that supports the answer on its own and weakens support when removed. Without timestamp labels, it raised grounded answer accuracy over the base model by 7.6 points on NExT-GQA and 7.2 points on ReXTime.

---

### 20. StrideKV: Accelerating Batched Long-Context Decoding via Periodic Reuse of Retrieved KV Cache
**Authors:** Bin Xiao, Yuanhao Guo, Li Yuan, Yonghong Tian, Weihao Yu
**arXiv:** [arxiv.org/abs/2612.35527](https://arxiv.org/abs/2612.35527)
**Summary:** StrideKV retrieves key-value cache entries on a shared schedule and reuses the GPU-resident entries between retrievals instead of fetching new ones for every decoding step. The authors report 34.4% to 66.0% higher A100 decoding throughput than ShadowKV across 60K–244K contexts, with close benchmark accuracy.
