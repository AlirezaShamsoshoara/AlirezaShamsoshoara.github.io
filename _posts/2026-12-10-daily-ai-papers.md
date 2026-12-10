---
title: "Daily AI Papers — December 10, 2026"
date: 2026-12-10
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-10/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - multimodal-vision
  - agent-evaluation
  - embodied-ai
---

### 1. CausalViT: A Native Causal Vision Encoder at Million-Token Scale
**Authors:** Muxi Diao, Lele Yang, Jiankang Chen, Bin Wen, Jiapeng Chen, Xiaohui Chen, Yulong Chen, Yuzhe Chen, Anran Ding, Haonan Fan, Yiyang Fan, Hongyi Fu, Xujie Han, Yufei Han, Wentao Hong, Kaiyu Jiang, Shixin Jiang, Bingyi Li, Chunyang Li, Xiaowei Li, Yingxin Li, Zihan Lin, Changyi Liu, Mingqiao Liu, Xikai Liu, Xinwei Long, Yancheng Long, Zeyi Lu, Na Nie, Yijie Nie, Qile Su, Jianxiong Wang, Xu Wang, Yunkun Wang, Zeyu Wang, Qingliu Wu, Yu Xia, Hanwei Xiao, Haoyang Xu, Wenbin Xu, Zhonghao Yan, Haoyu Zhang, Luoyuan Zhang, Qi Zhang, Tianke Zhang, Xuanyu Zheng, Lingzhi Zhou, Tingting Gao, Chengru Song
**arXiv:** [arxiv.org/abs/2612.11463](https://arxiv.org/abs/2612.11463)
**Summary:** CausalViT encodes images and video with a fixed-size memory for past frames, letting it process millions of visual tokens. The authors report that pairing it with PatchSelector removes 60–75% of visual tokens with little accuracy loss and speeds up language-model prefill 2.23× at 256K context.

---

### 2. Coding2Anything
**Authors:** Ke Wang, Jingtong Tan, Chengyu Shen, Zhen Hao Wong, Runming He, Haoyuan Liang, Xi Chen, Dave Christian Thio, Yunpu Xu, Guowen Li, Qiuyan Sun, Zhen Huang, Yizhi Gao, Yukang Huo, Fanyu Lin, Xinyu Liu, Bohan Zeng, Zhou Liu, Hongcheng Gao, Shipeng Luo, Guanting Dong, Gangtao Xin, Chong Chen, Zhenyu Liu, Wentao Zhang
**arXiv:** [arxiv.org/abs/2612.11844](https://arxiv.org/abs/2612.11844)
**Summary:** This survey reviews seven domains where generated code controls how outputs are produced, from media and interactive worlds to physical systems. It distinguishes code that runs from code that meets the task requirements and asks whether those requirements survive revisions.

---

### 3. PsyPhys-Bench: Can Vision-Language Models Perceive Psychological and Physiological States from Faces?
**Authors:** Yifei Li, Juncheng Yan, Naichuan Zheng, Jack Tang, Peiyu Wang, Mingyu Zhang, Yiru Zhang, Wenrui Liang, Sicheng Dai, Yuntao Wang, Yuanchun Shi
**arXiv:** [arxiv.org/abs/2612.13820](https://arxiv.org/abs/2612.13820)
**Summary:** PsyPhys-Bench tests whether vision-language models can infer facial cues and physiological signals from video using 10,110 test items. Across 31 models, emotion and eye state were recognized above chance, but physiological estimates correlated at most 0.17 with contact-sensor measurements.

---

### 4. WeMM-Embedding-Omni: Pushing the Embedding Frontier Across Modalities, Tasks, and Scales
**Authors:** Junjie Zhou, Ke Mei, Lei Li, Tianyi Wang, Qijie Wei, Guanyou He, Jinjing Huang, Chen Ling, Rihong Qiu, Feng Lin, Fengyun Rao, Jing Lyu
**arXiv:** [arxiv.org/abs/2612.15097](https://arxiv.org/abs/2612.15097)
**Summary:** WeMM-Embedding-Omni uses one embedding model for text, images, documents, audio, video, and inputs that mix these formats. The authors report that the largest model reaches 65.4 on MMEB-v3 and that jointly encoding audio and video outperforms encoding video alone.

---

### 5. OpticsLab: Can LLM Agents Run Laboratory Experiments?
**Authors:** Hongjin Qian, Jingsong Gao, Lei Xiong, Yuyang Hu, Guanting Dong, Yutao Zhu, Zhicheng Dou, Zheng Liu
**arXiv:** [arxiv.org/abs/2612.13082](https://arxiv.org/abs/2612.13082)
**Summary:** OpticsLab tests whether language-model agents can run simulated tabletop optics experiments and report calibrated measurements. Across 18 evaluated models, the strongest passed about half the tasks under strict calibration and could not assemble the hardest setup from scratch.

---

### 6. TWMI-Bench: Benchmarking Active Visual Agents across Multiple Images
**Authors:** Xiaoyu Liu, Yongdong Luo, Yuhao Chen, YiFan Zhang, Minghua Wu, Xiawu Zheng, Yibo Hu, Meiguang Jin, Chaoyou Fu
**arXiv:** [arxiv.org/abs/2612.13699](https://arxiv.org/abs/2612.13699)
**Summary:** TWMI-Bench contains 1,349 human-verified tasks that require agents to reason across images and assesses the quality and efficiency of their tool use. The strongest model reached 62.86% accuracy, and providing tools helped some models but hurt others.

---

### 7. SAMTok-v2: A Flexible-Prompt Object Tokenizer with Dense Grounded Data at Scale
**Authors:** Haobo Yuan, Yueyi Sun, Yujing Wang, Ceyuan Yang, Haodong Duan, Xin Zhang, Ming Zeng, Cheng Chen, Guangcan Mai, Lu Qi, Yunhai Tong, Tao Zhang, Yikang Zhou, Yuhao Wang, Haochen Wang, Jiacong Wang, Qingyu Shi, Dengxian Gong, Zhengdong Hu, Yuanzheng Wu, Zhuochen Wang, Bingyue Peng, Ming-Hsuan Yang, Xiangtai Li
**arXiv:** [arxiv.org/abs/2612.14240](https://arxiv.org/abs/2612.14240)
**Summary:** SAMTok-v2 represents objects prompted by points, boxes, or masks with the same two-token format and trains on grounded captions and masks for 11.2 million images. Its 4B model achieves 79.5 gIoU on GRES while averaging only half a point below its backbone on six visual question-answering benchmarks.

---

### 8. Spec2Repo: Benchmarking Coding Agents on Software Generation from Behavioral Specifications
**Authors:** Chuan Xiao, Zhengbo Jiao, Yiming Cheng, Juanxi Tian, Weiwei Xu, Bingxiang He, Hongyu Xian, Zhikang Chen, Chenhang Cui, Rui Huang, Jiadong Hou, Zhiqian Li, Junming Liu, Tailai Chen, Yuxin Tang, Yanghao Zhou, Jiahao Ni, Yangfu Li, Yanhan Zhou, Chenyu Liu, Zijian Zhou, Kaijie Zhang, Weidong Tang, Xin Yan, Qinglong Wang, Tianle Pu, Lingxiao Jing, Bofan Zhu, Zifan Zhang, Tianyi Jiang, Baojie Wang, Haizhao Fan, Fushun Cui, Qinlei Xie, De Hua, Chenxu Zhang, Jianghan Shen, Haitian Li, Mingyu Luo, Shanyu Rong, Wanhua Li, Zhijiang Guo, Mouxiang Chen, Qi Wang, Jingyuan Zhang, Wei Wang, Bing Zhao
**arXiv:** [arxiv.org/abs/2612.13254](https://arxiv.org/abs/2612.13254)
**Summary:** Spec2Repo asks coding agents to build repositories from behavioral specifications and empty workspaces across 150 tasks and five languages. The best model passed tests for 73.2% of individual capabilities but solved only 8.7% of entire tasks, often missing behaviors at component boundaries.

---

### 9. Kairos3.2: Steerability-Centric Scaling of World-Action Pretraining for Reliable Embodied Agents
**Authors:** Shan You, Fei Wang, Wenhao Li, Ruixuan Zhang, Feng Lv, Qiming Zhang, Pu Li, Zheng Zhang, Zeyu Liu, Yuwei Zhang, Kangkang Zhu, Zhi Tao, Cong Wan, Zhisheng Zheng, Qiao Tang, Ziyi Zhang, Qiang Wu, Xiaoming Wu, Xuzeng Fan, Shaopeng Yin, Bixuan Jin, Xiu Su, Tao Huang, Chen Change Loy, Dacheng Tao, Xiaogang Wang
**arXiv:** [arxiv.org/abs/2612.00978](https://arxiv.org/abs/2612.00978)
**Summary:** Kairos 3.2 pretrains a world-action model on 200,000 hours of egocentric data with instructions ranging from single motions to long-horizon goals. Scaling pretraining from 50,000 to 200,000 hours raised the reported few-shot success rate on real robots from 46.4% to 75.0%.

---

### 10. ClickWise: From Target Presence to Actionability in GUI Grounding
**Authors:** Yoonsik Park, Doohyuk Jang, Hyun Ryu, Eunho Yang, Joonhyung Park
**arXiv:** [arxiv.org/abs/2612.11116](https://arxiv.org/abs/2612.11116)
**Summary:** ClickWise tests whether GUI agents can tell when a visible target is actually reachable and enabled across 97 applications. Asking models to judge their own proposed clicks raised the average composite of click accuracy and refusal rate from 56.1 to 75.7 across 15 models.

---

### 11. CROSSBOW: Efficient Cross-gated 4D Representation Refinement Built On Frozen Weights for High-Resolution Reconstruction
**Authors:** Jisang Han, Pedro Vélez, Mehdi S. M. Sajjadi, Seungryong Kim, Thiemo Alldieck
**arXiv:** [arxiv.org/abs/2612.15486](https://arxiv.org/abs/2612.15486)
**Summary:** CROSSBOW injects features from a frozen 2D model into a frozen reconstruction backbone through a lightweight adapter. Applied to D4RT, it improves video depth and point-map accuracy and recovers thin structures and sharper boundaries without additional high-resolution supervision.

---

### 12. The Erasure Index: Your Model Still Remembers What It Unlearned
**Authors:** Anna Borisiuk, Andrey Savchenko, Alexander Panchenko, Elena Tutubalina
**arXiv:** [arxiv.org/abs/2612.05870](https://arxiv.org/abs/2612.05870)
**Summary:** The Erasure Index measures how quickly models relearn facts after unlearning relative to learning new facts. In the TOFU benchmark, some apparently clean checkpoints relearned forgotten facts in only 16–31% of the fresh-learning steps, suggesting the facts were hidden rather than removed.

---

### 13. DiFF3R: Distractor-Free Feed-Forward 3D Reconstruction via Cross-View Feature Completion
**Authors:** Yeji Choi, Paul Hyunbin Cho, Claire Kim, Jaewon Min, Jin Hyeon Kim, Jihye Park, Hyunhee Park, Park Min Kyu, Hyungju Chun, Jeany Son, Seungryong Kim
**arXiv:** [arxiv.org/abs/2612.15485](https://arxiv.org/abs/2612.15485)
**Summary:** DiFF3R reconstructs static scenes from casual images by recovering background features hidden behind transient objects using other camera views. It does not require distractor masks at inference, and the authors report gains on real-world distractor benchmarks.

---

### 14. Program2Video: Visual Programs as a Unified Vocabulary for Controllable Video Generation
**Authors:** Niladri Shekhar Dutt, Hyeonho Jeong, Niloy J. Mitra, Jakub Fiser
**arXiv:** [arxiv.org/abs/2612.13678](https://arxiv.org/abs/2612.13678)
**Summary:** Program2Video compiles compact visual programs into previewable controls for object motion, timing, layer order, and camera movement. The authors report more accurate geometric and temporal control than multiple baselines and a 12-point improvement over Wan 2.2 on Physics-IQ Verified.

---

### 15. MedSWE-Bench: A Benchmark for Biomedical Software Engineering Agents
**Authors:** Zhaoyang Zhu, Sicong Li, Zihan Liao, Luyao Ma, Zhihua Zhang, Lei Liu, Yue Shen, Jian Wang, Jinjie Gu
**arXiv:** [arxiv.org/abs/2612.01540](https://arxiv.org/abs/2612.01540)
**Summary:** MedSWE-Bench evaluates coding agents on 81 tasks from 33 biomedical software repositories, using independent tests for scientific correctness. The best of six models solved 49.4% of tasks, and many scientifically wrong patches still passed the agents’ own tests.

---

### 16. Exploring Visual Representations for World-Action Models
**Authors:** Jiacheng Dong, Lin-Zhuo Chen, Fangyi Xu, Jiayi Zhang, Yongkun Wen, Kecheng Zheng, Yinghao Xu
**arXiv:** [arxiv.org/abs/2612.12528](https://arxiv.org/abs/2612.12528)
**Summary:** A controlled study of more than 100 matched world-action models finds that visual latents from pretrained encoders generalize better than reconstruction latents, especially out of domain. Using a second latent space as a training target rather than an input combines their strengths and improves reported robotics benchmark results.

---

### 17. Bind-and-Reconstruct Post-Training for VLA In-Context Learning
**Authors:** Taewook Kang, Minjae Lee, Minjae Lee, Jonghyun Choi
**arXiv:** [arxiv.org/abs/2612.14355](https://arxiv.org/abs/2612.14355)
**Summary:** BRIDGE post-trains vision-language-action policies to link demonstrated actions to observations and instructions, then reconstruct those actions. Across multiple backbones and benchmarks, the authors report better adaptation to new tasks from demonstrations than prior in-context methods.

---

### 18. Robot Daily Exam: Benchmarking Self-Improving Robot-Use Agents in Daily Work
**Authors:** Jiaji Deng, Hao Chen, Yue Wu, Zhaoyang Liu, Bolin Ding
**arXiv:** [arxiv.org/abs/2612.15352](https://arxiv.org/abs/2612.15352)
**Summary:** Robot Daily Exam evaluates agents across 10 consecutive simulated workdays in each of six workplaces, with persistent state and human feedback. Cross-day memory improved performance, but simulator feedback still overestimated actual subtask completion.

---

### 19. SpatialRT: Over 200x Acceleration for Photorealistic Embodied Simulation
**Authors:** Xukun Qin, Pingrui Zhang, Haotian Wang, Xianqiang Gao, Zhongrui You, Junli Liu, Delin Qu, Jiacheng Bao, Haoran Yang, Dong Wang, Zhigang Wang, Bin Zhao
**arXiv:** [arxiv.org/abs/2612.14607](https://arxiv.org/abs/2612.14607)
**Summary:** SpatialRT separates photorealistic rendering from physics simulation so that concurrent worlds can share cached scene data. The authors report more than a million frames per second across 65,535 concurrent worlds and faster reinforcement and imitation learning in their benchmarks.

---

### 20. Training at Long Context via an Adaptive-Size Refreshable Memory
**Authors:** Farid Adilazuarda, Piotr Nawrot, Edoardo M. Ponti
**arXiv:** [arxiv.org/abs/2612.10052](https://arxiv.org/abs/2612.10052)
**Summary:** RefMem periodically reassesses which cached tokens to keep, making Transformer memory adaptive during both training and serving. The authors report statistically indistinguishable accuracy from full memory on six long-context benchmarks, while fitting about three times as much training context on an H200.
