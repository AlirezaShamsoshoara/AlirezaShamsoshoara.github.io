---
title: "Daily AI Papers — December 26, 2026"
date: 2026-12-26
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-26/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - agent-evaluation
  - model-efficiency
  - embodied-ai
---

### 1. The 2KB Token: Attending Directly to a Shared Cross-Layer KV Cache
**Authors:** Lucian Bicsi
**arXiv:** [arxiv.org/abs/2612.40502](https://arxiv.org/abs/2612.40502)
**Summary:** The authors compress a token's keys and values across all transformer layers into a shared 2 KB code and run attention directly on it. On Qwen3-4B and Llama-3.1-8B-Instruct, the method retained 98.8–99.3% of the full-precision LongBench score and increased peak decoding throughput 2.0–5.25× on one NVIDIA L4.

---

### 2. State in Plain Words: How Language Reshapes Work Across LLM Agent Handoffs
**Authors:** Yiheng Sun, Huifei Wang, Yancheng Zhu, Zhenyu Li, Zebin Zhao, Yifan Yuan
**arXiv:** [arxiv.org/abs/2612.40097](https://arxiv.org/abs/2612.40097)
**Summary:** Across 360 tasks, natural-language handoffs filtered out noise but changed the apparent status of claims without justification in 16.8% of single-step handoffs. Even when the handoff preserved all queried topics, agents reversed 32.7% of decisions made with the full record.

---

### 3. SAM 3D Body: Robust Full-Body Human Mesh Recovery
**Authors:** Xitong Yang, Devansh Kukreja, Don Pinkus, Anushka Sagar, Taosha Fan, Jinhyung Park, Soyong Shin, Jinkun Cao, Jiawei Liu, Nicolas Ugrinovic, Matt Feiszli, Jitendra Malik, Piotr Dollar, Kris Kitani
**arXiv:** [arxiv.org/abs/2602.15989](https://arxiv.org/abs/2602.15989)
**Summary:** SAM 3D Body recovers a full 3D human mesh, including hands and feet, from one image and accepts optional keypoint or mask prompts. Its open-source mesh representation separates skeletal structure from surface shape, and the authors report stronger generalization than prior methods on varied poses and imaging conditions.

---

### 4. Looped Weight-Space Programming: LLM-Written Transformers for Long Algorithmic Reasoning
**Authors:** Abdelrahman Elsayed, Ahmed Heakl, Abdelrahman Shaker, Fahad Khan, Salman Khan
**arXiv:** [arxiv.org/abs/2612.41432](https://arxiv.org/abs/2612.41432)
**Summary:** An LLM writes the weights of a transformer block that implements one step of an algorithm, then the model repeats that block as needed. The resulting 20,000-weight model solved every Maze-Hard test maze while gradient descent on the same architecture solved none, and the written model generalized to mazes as large as 100,000 by 100,000.

---

### 5. CADFlow: Evaluating Multimodal Agents on Productivity Tasks via Professional CAD Workflows
**Authors:** Yuchi Wang, Xinyu Fang, Rongyao Fang, Tiancheng Gu, Weihao Yu, Xilin Wei, Yizhou Wang, Dayiheng Liu, Hongsheng Li, Shuai Bai
**arXiv:** [arxiv.org/abs/2612.41332](https://arxiv.org/abs/2612.41332)
**Summary:** CADFlow tests multimodal agents on 130 professional CAD assignments across five domains, scoring functional correctness, engineering quality, and visual quality separately. The best of 12 tested models scored 71.93 out of 100, and most scored below 50.

---

### 6. BambooSR: Super-Resolving Dark Matter Detection with Physics-Aware Implicit Neural Representation
**Authors:** Xiaoyan Fan, Lin Gu, Youhui Yun, Chencheng Han, Xun Chen, Jiamin Wang, Xu Wang, Shibo Zhang, Yuhan Xie, Shuhong Liu, Ning Zhou, Ziteng Cui
**arXiv:** [arxiv.org/abs/2612.31909](https://arxiv.org/abs/2612.31909)
**Summary:** BambooSR reconstructs a continuous light field from sparsely sampled detector readings and uses physics priors to estimate signals at inactive sensors. On real PandaX-4T events near the detector wall, it improved calibrated position-reconstruction resolution by 39.6%.

---

### 7. SafeJev: Toward Scalable Monitoring through Question-Conditioned Activation Monitoring
**Authors:** Hongjian Zhou, Sean Wu, Jinge Wu, Jaewon Lee, Junchi Yu, Fenglin Liu, Lei Clifton, David A. Clifton
**arXiv:** [arxiv.org/abs/2612.37326](https://arxiv.org/abs/2612.37326)
**Summary:** SafeJev compresses a frozen model's activations once and answers multiple trained monitoring questions in a batch. It improved mean AUROC from 0.692 to 0.768 across six tasks, with the gain driven by knowledge denial, and scored five questions together in 69.7 ms compared with 320.9 ms in separate passes.

---

### 8. What Drives On-Policy Self-Distillation? From Privileged Information to Epistemic Contrast
**Authors:** Yongkang Yang, Zhezheng Hao, Jiarui Yu, Hong Wang, Lixin Liu, Qiang Lin, Xiaoyun Liang, Hande Dong
**arXiv:** [arxiv.org/abs/2612.40749](https://arxiv.org/abs/2612.40749)
**Summary:** Across the authors' experiments, the difference in deliberation between teacher and student predicted self-distillation outcomes better than access to reference solutions. Their EpiC method contrasts deliberative and direct outputs from a frozen model and outperformed standard on-policy self-distillation across 14 tested configurations.

---

### 9. Roll-JEPA: Compressing the World Without Losing Control
**Authors:** Fan Yang, Yuting Su, Yuncheng You, Zesen Gan, Fugui Fan, Ningyuan Zhao, Xiaobo Wang, Peiguang Jing
**arXiv:** [arxiv.org/abs/2612.37438](https://arxiv.org/abs/2612.37438)
**Summary:** Roll-JEPA trains a robot representation to predict future states while retaining the information needed to choose actions. The 20-million-parameter policy reached 96.7% success across 40 LIBERO tasks after two hours of training on one RTX 5090.

---

### 10. CalibFlow: Self-Calibrated Spectral Flow for Training-Free Model Merging
**Authors:** Yan Hong, Ziheng Peng, Yujie Zhou, Zhihao Chen, Jun Lan, Huijia Zhu, Weiqiang Wang, Jianfu Zhang
**arXiv:** [arxiv.org/abs/2612.38977](https://arxiv.org/abs/2612.38977)
**Summary:** CalibFlow combines differences in specialist weights with prompt activations to decide what to preserve when merging models that share a base checkpoint. Across four base models and merges of 4 to 16 experts, the training-free method improved retention of general and specialist abilities over the tested baselines.

---

### 11. SingVL: Strengthening and Unifying Specialist Capabilities in Vision-Language Models
**Authors:** SingVL Team: Yichen Bai, Jialun Cai, Zhihao Chen, Liangbo He, Yan Hong, Lan Li, Siyuan Li, Wei Li, Yan Li, Zongyi Li, Zhongcai Lyu, Chuanbiao Song, Taoyang Wang, Chao Xu, Zeyu Yan, Xiaofei Yin, Linhan Cao, Xinran Duan, Yatai Li, Zhiheng Li, Ziheng Peng, Haozhan Shen, Lai Wei, Beibei Zhang, Yunxiang Zhang, Yujie Zhou, Jun Lan, Weiqiang Wang, Shuheng Zhou, Huijia Zhu
**arXiv:** [arxiv.org/abs/2612.33738](https://arxiv.org/abs/2612.33738)
**Summary:** SingVL uses targeted specialist training, expert demonstrations, and multi-teacher on-policy distillation to combine visual perception and reasoning skills in one model. Its final model outperformed the starting checkpoint on the mean score in each of four evaluation categories covering general, specialist, and safety tasks.

---

### 12. DESA: Delivered-Energy Spectral Allocation for Merging Reinforced Experts
**Authors:** Hongbo Zhao, Fanhu Zeng, Mingkun Yang, Fei Zhu, Zhibo Yang, Shuai Bai, Gaofeng Meng, Zhaoxiang Zhang
**arXiv:** [arxiv.org/abs/2612.39741](https://arxiv.org/abs/2612.39741)
**Summary:** DESA merges experts trained with verifiable rewards by reallocating how much each expert contributes in a shared spectral representation. It outperformed the tested merging baselines in average accuracy and capability recovery across both language and vision-language expert pools.

---

### 13. Beyond a Single Agent: Information-Flow Control Against Prompt Infection in Multi-Agent LLM Systems
**Authors:** Marlena Flüh, Tolga Erdönmez, Johannes Lohmöller, Soo-Yon Kim, Sandra Geisler, Daniel Truhn, Klaus Wehrle, Jan Pennekamp
**arXiv:** [arxiv.org/abs/2612.37946](https://arxiv.org/abs/2612.37946)
**Summary:** The authors show that safeguards built for one agent can fail to preserve trust boundaries when agents exchange information. Their multi-agent information-flow controls reduced attack success to at most 0.6% across three open-weight models in their benchmark.

---

### 14. SpaceNeXt: Spatial Understanding Is All About Language-Geometry Consistency
**Authors:** Yunheng Li, Hao Li, Yi Zhang, Yanqing Sheng, Qibin Hou, Ming-Ming Cheng
**arXiv:** [arxiv.org/abs/2612.30876](https://arxiv.org/abs/2612.30876)
**Summary:** SpaceNeXt identifies referenced objects and places them in a shared 3D coordinate system so related spatial questions can be answered against consistent geometry. Its 4B model, trained on 17,000 examples, scored 76.5 on full ReVSI and 86.5 on VSTI-Bench, outperforming the strongest open-source baseline on both.

---

### 15. DreamTamer: From Lucky Samples to Reliable Futures in Action Conditioned World Models
**Authors:** Haobo Li, Yanhong Zeng, Zeyu Lou, ZePeng Lin, Haoran Qian, Qin Zhao, Zhihao Xie, Yujun Shen, Zhipeng Zhang
**arXiv:** [arxiv.org/abs/2612.39173](https://arxiv.org/abs/2612.39173)
**Summary:** The authors find that action-conditioned world models can predict different robot interaction outcomes from identical inputs when only the sampling seed changes. DreamTamer focuses reinforcement learning on early denoising steps and rewards faithful motion, raising success recall on real-robot trajectories to 90.6% from 72.7% and 81.3% for two comparison models.

---

### 16. Do LLM Reviewers Favor LLM-Rewritten Papers? Evidence from Neutral and Acceptance-Maximizing Rewrites
**Authors:** Jie Ying
**arXiv:** [arxiv.org/abs/2612.41229](https://arxiv.org/abs/2612.41229)
**Summary:** The authors compare five model reviewers' ratings of original papers, clarity-focused rewrites, and rewrites optimized for acceptance using a matched set of 117 papers. Most ratings tied, but the rewrites had tie-adjusted win rates of 53.4% and 55.9% against the originals, respectively.

---

### 17. WEDex: Can Frontier Models Control Two Dexterous Hands in the Real World?
**Authors:** WorldEngine AI Inc.: Boqian Li, Changhao Song, Jieyu Zhao, Haonan Chang, Jiawei Yang, Di Huang, Yue Wang
**arXiv:** [arxiv.org/abs/2612.40532](https://arxiv.org/abs/2612.40532)
**Summary:** WEDex evaluates seven frontier models on 33 real-world tasks with a robot that has two five-fingered hands. The best model succeeded in 45.2% of trials and solved 22 tasks at least once, but it solved only five in all ten attempts.

---

### 18. From Policies to Systems: Characterizing and Optimizing Embodied AI Execution with EmbodiedPerf
**Authors:** Yichong Zhang, Jiayi Qian, Yanxiang Zhu, Zizhuo Wang, Jason Jabbour, Zishen Wan
**arXiv:** [arxiv.org/abs/2612.40954](https://arxiv.org/abs/2612.40954)
**Summary:** EmbodiedPerf measures latency and energy for complete robotic tasks and captures interference between high-level policies and low-level control. Its shared-GPU runtime cut 99th-percentile control response time by up to 5.8× on Jetson Thor and raised simulated humanoid landing success from 28 to 47 out of 50 trials.

---

### 19. Language Models as Observers of Their Own Bias
**Authors:** Emilio Ferrara
**arXiv:** [arxiv.org/abs/2612.34280](https://arxiv.org/abs/2612.34280)
**Summary:** Across three model families, models forecasting their own stereotype bias offered little predictive value beyond models observing the same prompts from the outside. The study argues that bias audits should treat observed behavior, not model self-reports, as the reference.

---

### 20. Asynchronous RL Done Right: Balance the Nodes Before Bounding Staleness
**Authors:** Kazuki Fujii, Hayate Iso, Yueying Li, Pavani Majety, Pantea Zardoshti, Zichao Yue, Shreya Gupta, Rahul Raman, Akash Mehra, Parth Mannan, Terry Kong, Jon Barker, Vitaly Kurin, Jorge Albericio Latorre, Preyesh Dalmia, Jonathan Raiman, Saurabh Mishra, Ashwath Aithal, Mohammad Shoeybi, Bita Darvish Rouhani
**arXiv:** [arxiv.org/abs/2612.39594](https://arxiv.org/abs/2612.39594)
**Summary:** Across 59 reasoning RL runs, rebalancing trainer and rollout workers improved steady-state update throughput 1.80–2.15× over trainer-bound allocations. All eight observed training collapses occurred in trainer-bound runs with staleness above 15, and relaxing the staleness limit did not improve throughput once rollout regeneration stopped limiting batch supply.
