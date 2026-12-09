---
title: "Daily AI Papers — December 09, 2026"
date: 2026-12-09
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-09/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - model-post-training
  - agent-evaluation
  - 3d-vision
---

### 1. ECOS: Exploration-Calibrated On-Policy Self-Distillation
**Authors:** Chengxiang Huang, Haopeng Zhang, Rui Dai, Kaikui Liu, Xiangxiang Chu, Piotr Koniusz
**arXiv:** [arxiv.org/abs/2612.09310](https://arxiv.org/abs/2612.09310)
**Summary:** ECOS adjusts targets during on-policy self-distillation to prevent the student model's outputs from becoming prematurely deterministic. Across 15 task and model-scale settings, the authors report better performance and more consistent results across random seeds.

---

### 2. ZGCM-1.5-27B: A Fully Open Study of the Gains and Limits of Benchmaxxing in Post-Training
**Authors:** ZGCM Team, Haoxiang Guan, Jiyan He, Yifei Shen, Xiaoqing Zhang, Shuai Chen, Zhangquan Chen, Wenjun Feng, Jinghao Guo, Guang Liang, Xinping Lei, Hao Liu, Shuai Liu, Yuxuan Ren, Jinbo Sun, Chuyang Wei, Yantai Xie, Yanzhi Zhang, Kexin Zhou, Minghang Zhu, Kai Chen, Yitong Duan, Weiyang Jin, Tie-Yan Liu, Duyu Tang, Yu Shi, Zihan Zhang, Shuxin Zheng
**arXiv:** [arxiv.org/abs/2612.09708](https://arxiv.org/abs/2612.09708)
**Summary:** The authors use public benchmarks to diagnose capability gaps in a 27B model, then build new training tasks screened for contamination. They report gains on targeted benchmarks and some transfer to related tasks, but also note that higher scores can come with longer reasoning and redundant tool calls.

---

### 3. Armil: Verifiable Recursive Self-Improvement of AI Infrastructure
**Authors:** Xingyu Yi, Chen Zhao, Yunshen Zhou, Xin Guo
**arXiv:** [arxiv.org/abs/2612.11567](https://arxiv.org/abs/2612.11567)
**Summary:** Armil lets an AI optimizer improve the infrastructure it runs on, with an independent check for numerical correctness before each change is promoted. The authors report a 10.17× serving-throughput gain across 11 promoted versions and show that replay-based checks alone accepted faulty kernels in controlled tests.

---

### 4. HarnessTax: How Much Does the Harness Matter for Coding Agents?
**Authors:** Melissa Z. Pan, Shuo Yang, Negar Arabzadeh, Wei-Lin Chiang, Ion Stoica, Matei Zaharia
**arXiv:** [arxiv.org/abs/2612.05657](https://arxiv.org/abs/2612.05657)
**Summary:** The authors compare eight models across three coding-agent harnesses and four benchmarks, finding that the harness usually affects cost more than task success. On Terminal-Bench 4.0, Claude Code cost 2.1× as much as Pi for the same model without a statistically detectable difference in success rate.

---

### 5. RSI-Exam 1.0: Benchmarking Recursive Self-Improvement through Executable Research
**Authors:** Xinyu Ye, Kaiwen Xiong, Haoqin Tu, Siwei Han, Haonian Ji, Junlin Chen, Meng Chen, Jianwen Chen, Shi Qiu, Wenhao Zheng, Zhaoyang Wang, Huichi Zhou, Sicong Jiang, Haoting Zhang, Jiaqi Liu, Xingbo Du, Yanqing Liu, Nuo Yi, Peng Xia, Xiaoke Huang, Lei Cai, Fang Wu, Zijun Wang, Juncheng Wu, Siyu Lin, Yixuan Wang, Yiyang Zhou, Brian R. Bartoldson, Mingyu Chen, Sasha Cui, Haoyue Dai, Daize Dong, Jiawen Du, Zhenbang Du, Ansel Kaplan Erol, Shicheng Fan, Yangzhenyu Gao, Yifeng Guan, Qijun Han, Yuwei Han, Jinghai He, Thorben Jansen, Nanshan Jia, Yingxin Jia, Yanqiong Jiang, Bhavya Kailkhura, Chenxin Li, Hangqi Li, Jiahan Li, Kaican Li, Shangzhe Li, Yiyao Li, Yuchen Li, Zhi Li, Zhixu Li, Zhongzhi Li, Zongxia Li, Yuanze Lin, Yue Liu, Zhiwei Liu, Mengyao Lu, Yifan Lu, Nanqing Luo, Satya Sai Srinath Namburi GNVV, Junzhi Ning, Peizhi Niu, Mika Okamoto, Shu Pu, Tianhao Qi, Sucheng Ren, Chandan Singh, Haoran Sun, Jiankai Sun, Yehui Tang, Bo Wang, Chao Wang, Feng Wang, Jiayu Wang, Kangrui Wang, Tianfu Wang, Yuhan Wang, Dongxia Wu, Huaijin Wu, Xiyang Wu, Renqiu Xia, Zhiqiu Xia, Weihang Xiao, Hao Xiong, Xinyu Yang, Yaolong Yu, Long Yuan, Kaide Zeng, Congyu Zhang, Rongzhi Zhang, Tiezheng Zhang, Yuhui Zhang, Zhixian Zhang, Zongzheng Zhang, Bingchen Zhao, Haoyu Zhao, Yusheng Zhao, Jie Zhu, Rojin Ziaei, Meng Fang, Jingshen Wang, Zilong Zheng, Yu An, Hector Liu, Jiawei Zhou, Yuejiang Liu, Weitong Zhang, Xiao Wang, Ying Wei, Yao Lu, Tong Xie, Sheng Wang, Dongruo Zhou, Ningyu Zhang, Jiaheng Zhang, Manling Li, Linjie Li, Zhen-Yu Zhang, Calvin Xiao, Huan-ang Gao, Patrick Diamond, Jianqing Fan, Peter Glynn, Yun Li, Tengyu Ma, Yejin Choi, David Pennock, Jun Wang, Lei Xing, Alan Yuille, James Zou, Chaithanya Bandi, Vincent Sunn Chen, Steven Dillmann, Zhen Dong, Yuyin Zhou, Junchi Yan, Hongyi Wang, Linjun Zhang, Zeyu Zheng, Cihang Xie, Huaxiu Yao
**arXiv:** [arxiv.org/abs/2612.12838](https://arxiv.org/abs/2612.12838)
**Summary:** RSI-Exam 1.0 evaluates whether agent-made improvements to working methods generalize to hidden inputs across 80 research tasks. The best of 19 evaluated model-harness combinations averaged 48.7 out of 100, and every system scored worse on hidden inputs than on visible ones.

---

### 6. Speak Early, Commit Late: An Anchor-Producer Architecture for Thinking While Speaking in a Full-Duplex Voice Model
**Authors:** Jie Jin, Ziyin Ma, Min Yin, Jinyu Chen, Haigang Song, Zhaoyi Zhang, Shude Yang, Yu Yao
**arXiv:** [arxiv.org/abs/2612.12517](https://arxiv.org/abs/2612.12517)
**Summary:** A full-duplex voice model starts speaking while reasoning in the background and delays definitive claims until the reasoning supports them. On 1,000 Big Bench Audio questions, the commitment policy raised spoken-answer accuracy from 83.1% to 97.6% and reduced retractions from 11.6% to 2.2%.

---

### 7. Code Any Shape: Feedforward 3D Program Generation from a Single Image
**Authors:** Zehan Zheng, Wei Cao, Chenlong Wang, Xingrui Wang, Esther Xu Fei, Jianwen Xie, Yaoyao Liu, Jieneng Chen, Alan Yuille
**arXiv:** [arxiv.org/abs/2612.11712](https://arxiv.org/abs/2612.11712)
**Summary:** Code-Any-Shape generates an editable 3D geometry program from a single image without an iterative rendering loop. The authors report performance comparable to agent-based methods at roughly 200× lower cost.

---

### 8. MetroMesh: City Mesh Generation from Sparse Aerial Views via Geometry-Anchored Masked Voxel Completion
**Authors:** Minkyung Kwon, Youngjin Shin, Jooho Son, Sangoh Kim, Seungryong Kim, Jin-Hwa Kim
**arXiv:** [arxiv.org/abs/2612.13005](https://arxiv.org/abs/2612.13005)
**Summary:** MetroMesh reconstructs textured city meshes from sparse aerial images by inferring unobserved geometry and assembling the generated chunks. Across three unseen cities in the sparsest setting, the authors report 26–66% lower Chamfer distance than the best baseline for each city.

---

### 9. EdenLive: Real-Time Generative Rendering from Any Visual Reference
**Authors:** Zehuan Huang, Tian-Xing Xu, Chunli Peng, Cheng Zhang, Zeyi Zheng, Yifei Song, Zekai Gu, Zhipeng Yu, Peng Wang, Yan-Pei Cao
**arXiv:** [arxiv.org/abs/2612.11880](https://arxiv.org/abs/2612.11880)
**Summary:** EdenLive uses reference video to render interactive scenes while leaving game logic and world state in the source program. The authors report that a single GPU can render 720p video at over 24 frames per second while responding to user input.

---

### 10. Quantization Everywhere with Rotated Fourier Surrogate
**Authors:** Tianyi Chen, Sihan Chen, Xiaoyi Qu, Dan Zhao, Ruomei Yan, Can Goksen, Zhou Fang, Jean-Pascal Billaud, Maziar Sanjabi, Jason Li, Philippe Lacaille, Zejun Huang, Kunyu Cai, Christina Huang, Anil Ramakrishna, Daqi Sun, Mingfu Liang, Kavosh Asadi, Baekjin Kim, Loki Chen, Chongyang Bai, Henry Ma, Zaiwei Zhang, Yanhui Guo, Dian Yu, Feng Qi, Ankit Peshin, Yufei Li, Zhou Wang, Zhe Xu, Kevin Huang, Brooke Bian, Zhe Xu, Jongwoo Ko, Pashmina Cameron, Luming Liang, Yuzhen Huang, Shike Mei, Yavuz Yetim, Liyuan Li, Chao Li, Gaoxiang Liu, Sandeep Pandey, Xi Liu, Frank Shyu, Luke Simon
**arXiv:** [arxiv.org/abs/2612.00568](https://arxiv.org/abs/2612.00568)
**Summary:** Rotated Fourier Surrogate replaces the usual straight-through gradient approximation with one that accounts for the structure of quantization. The authors report improvements across integer and floating-point formats, several quantization workflows, and model families including language and vision models.

---

### 11. LiteVA: A Compact Task-Conditioned Vision-Action Policy for Real-Time Industrial Manipulation
**Authors:** Bo Zhan, Junhao Tan, Rouru Ruan, Heshuai Li, Dongxu Zhou, Liang Zhang, Zhijun Yang, Wenhai Hu, Weihao Yu
**arXiv:** [arxiv.org/abs/2612.07734](https://arxiv.org/abs/2612.07734)
**Summary:** LiteVA uses a task ID instead of free-form language to control a robot with a compact 9.54-million-parameter policy. It succeeded in 67 of 100 physical workcell trials versus 50 for SmolVLA, and its simulation checkpoint generated a 50-action chunk in 14.2 milliseconds on a Jetson AGX Orin.

---

### 12. DexWAM: Learning General Dexterous World Action Model from Egocentric Human Data
**Authors:** Ruowen Zhao, Rongxu Cui, Jingrui Pang, Zuyan Liu, Jiangfeng Liu, Jiahui Tian, Shuhe Huang, Chengwen Zhang, Chendong Xiang, Kai Ma, Hengkai Tan, Jun Zhu
**arXiv:** [arxiv.org/abs/2612.09718](https://arxiv.org/abs/2612.09718)
**Summary:** DexWAM learns dexterous manipulation from more than 50,000 hours of first-person human demonstrations before fine-tuning with robot data. The authors report gains over strong baselines in both familiar and unfamiliar settings, including generalization to new scenes.

---

### 13. WearAct: Streaming, High-Quality and Interactive Video Virtual Try-On
**Authors:** Mengting Chen, Zuan Gao, Taihang Hu, Yefeng Shen, Xingjian Wang, Zhao Wang, Zhengtao Wu, Hao Yan, Ge Wu, Hao Sun, Tao Liu, Yaqi Cai, Wei Li, Bo Zheng
**arXiv:** [arxiv.org/abs/2612.13700](https://arxiv.org/abs/2612.13700)
**Summary:** WearAct extends streaming virtual try-on to interactions such as opening a jacket or lifting a hood. The authors introduce a benchmark for garment fidelity, temporal consistency, and interaction correctness and report improvements on it and on public benchmarks.

---

### 14. OSCP: Ordered State-Change Prediction for Reinforcement Learning of Agents
**Authors:** Yaoyin Zhang, Chongjun Tu, Zhibo Wang, Wei Cheng, Shuang Li, Difan Zou, Gang Yu
**arXiv:** [arxiv.org/abs/2612.13675](https://arxiv.org/abs/2612.13675)
**Summary:** OSCP trains an agent to predict the ordered state changes observed in its own successful reinforcement learning rollouts. The authors report a 9.5 percentage-point gain over GRPO on ALFWorld and 40.6% fewer rollouts to reach a 40% training success rate on ScienceWorld.

---

### 15. DreamLite2: Efficient On-Device Image Generation and Editing with Hybrid Diffusion Transformer
**Authors:** Haoxiang Rao, Kailai Feng, Yuxiang Wei, Bo Chen, Yang Pan, Wei Zhou, Chun Liu, Xiaoming Li, Fang Zhao, Caifeng Shan, Jagmohan Chauhan, Yuan Gao, Daniel K. Du
**arXiv:** [arxiv.org/abs/2612.12225](https://arxiv.org/abs/2612.12225)
**Summary:** DreamLite2 is a compact diffusion transformer that combines text-to-image generation and instruction-guided editing on mobile devices. The authors report that it generates or edits 1024 × 1024 images in under three seconds on an iPhone 17 Pro.

---

### 16. Fantastic Tokens and Where to Edit Them: Fast, Faithful Editing with Sparse Edit Maps
**Authors:** Chih-Hao Lin, Jin Huang, Haoxiang Li, Shenlong Wang
**arXiv:** [arxiv.org/abs/2612.11698](https://arxiv.org/abs/2612.11698)
**Summary:** Revelio predicts which latent tokens need to change for an image or video edit and leaves the remaining tokens untouched. The authors report that this preserves unedited regions better while using 2.8–3.9× less diffusion-transformer compute in their experiments.

---

### 17. RiboLoop: A parameter-efficient and interpretable RNA foundation Model
**Authors:** Jiahao Zhang, Shiyu Jiang, Xinyue Xu, Jiayuan Ding, Hao Wang, Mohsen Guizani, Fakhreddine, Karray, Le Song, Chenglong Li, Adrian Weller, Yanjun Li, Lijie Hu
**arXiv:** [arxiv.org/abs/2612.12434](https://arxiv.org/abs/2612.12434)
**Summary:** RiboLoop reuses transformer layers to build compact RNA models whose representations can be compared across successive passes. On standard benchmarks, the authors report strong secondary-structure prediction and find that structural information continues to improve over more passes than functional information does.

---

### 18. Fuxi: Conflict-Aware Tri-Level Coordination for Unified Multimodal Understanding and Generation
**Authors:** Yatai Ji, Shanlin Sun, Tian Xie, Shoufa Chen, Tan Wang, Dake Chen, Mengmeng Xu, Zixuan Ye, Yuanpeng Tu, Zhiheng Liu, Shilong Zhang, Wenyi Wu, Feng Cai, Belinda Zeng, Ping Luo, Zhe Wang
**arXiv:** [arxiv.org/abs/2612.09674](https://arxiv.org/abs/2612.09674)
**Summary:** Fuxi shares a visual backbone but gives understanding and generation separate pathways within it. The authors report that the changes improve both kinds of tasks and allow one model to understand, generate, and edit images.

---

### 19. Not All Teachers Are Reachable: A Statistical Manifold View of On-Policy Distillation
**Authors:** Mohan Jing, Yue Yang, Kaili Zhang, Bo Tang, Tao Liu, Weiqing Li
**arXiv:** [arxiv.org/abs/2612.11322](https://arxiv.org/abs/2612.11322)
**Summary:** The authors frame on-policy distillation as a question of whether a student can represent the teacher's output distribution. In their experiments, a small model matched a same-architecture teacher more closely than larger same-family teachers, and routing multiple teachers by domain improved the fit.

---

### 20. What Memory Do World Models Need?
**Authors:** Mingxuan Cui, Shihua Zhang, Haiquan Lu, Xinchao Wang
**arXiv:** [arxiv.org/abs/2612.13504](https://arxiv.org/abs/2612.13504)
**Summary:** AptMem gives different attention heads compressed history, selected visual details, or both so an interactive world model can remember scenes on revisits. The authors report video quality comparable to storing the full history on WBench, with lower latency and peak GPU memory in separate profiling.
