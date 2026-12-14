---
title: "Daily AI Papers — December 14, 2026"
date: 2026-12-14
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-14/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - robot-learning
  - world-models
  - multimodal-models
---

### 1. LingSante-3.1-flash: Pushing the Frontier of Medical Intelligence
**Authors:** LingSante Team
**arXiv:** [arxiv.org/abs/2612.16318](https://arxiv.org/abs/2612.16318)
**Summary:** LingSante-3.1-flash is an open-weight mixture-of-experts model with 560 billion total parameters and 25 billion active per token, trained for medical reasoning and tool use while retaining general capabilities. Its training combines a curated medical corpus, clinical decision trajectories, and distillation from specialized reinforcement-learning teachers.

---

### 2. From My Robot to Yours: Turning Local Experience into Transferable Robot Skills
**Authors:** Li, Peiyan, Xia, Tianyi, Lou, Yunfan, Wang, Yutao, Zhu, Xiyu, Jin, Tianle, Xu, Chengdong, Wang, Zihan, Li, Zeding, Chi, Junjian, Ma, Qisen, Xia, Wenke, Wang, Zhi, Ye, Wen, Chen, Yixiang, Yang, Jiabing, Xu, Yuan, Zhu, Yuze, Guan, Yide, Song, Wenxuan, Li, Qiwei, Guo, Jun, Liu, Pinxin, Hu, Yingdong, An, Dong, He, Keji, Si, Chenyang, Huang, Shiyu, Pang, Zhibo, An, Sizhe, Zhang, Shanghang, Liu, Hanwu, Huang, Yan, Wang, Liang, Kong, Tao, Cui, Baoqiu, Tan, Tieniu
**arXiv:** [arxiv.org/abs/2612.17072](https://arxiv.org/abs/2612.17072)
**Summary:** OpenSauce lets coding agents capture robot task know-how as reusable skills and adapt those skills through interfaces specific to each platform, without collecting new data or retraining model weights. In the authors’ real-to-real transfer tests, mean success rose from 30.0% when developing from scratch to 94.4% when reusing skills.

---

### 3. Lento 1.0: Unlocking Real-time Generalist Robot-Use Agents via Minimal-Complete Interfaces
**Authors:** Zhang, Yixian, Nie, Yi, Li, Zuojun, Zhang, Huanming, Wei, Jing, Hu, Zhipeng, Li, Wenbo, Zhou, Jiakai, Cheng, Ke, Fu, Xu, Chen, Zhijun, Zhu, Chunyang, Xu, Xin, Rao, Jiaji, Luo, Xi, Ke, Lei, Tang, Wenhao, Gu, Qiuyi, Chen, Xu, Ao, Rui, Li, Kangyu, Huang, Minhang, Chen, Chao, Miao, Yuzhuo, Zhang, Jialin, Wu, Baodong, Zhang, Quanlu, Li, Boxun, Ding, Wenbo, Wang, Yu, Gao, Feng, Yu, Chao
**arXiv:** [arxiv.org/abs/2612.18627](https://arxiv.org/abs/2612.18627)
**Summary:** Lento 1.0 uses a compact, closed-loop robot interface and was trained on 6,600 simulated trajectories without reinforcement learning or physical-robot data. The authors tested it on three physical robots and report 0.89 seconds of real-world end-to-end latency excluding network time.

---

### 4. Benchmarking and Improving Robot Policies under Timing Shifts of Uncontrolled Partners
**Authors:** Lee, Hyeongmin, Jeon, Seonghu, Hong, Sunghwan, Jung, Jaeyoon, Choi, Suhwan, Kim, Jin Hyeon, Kim, Seungryong, Lee, Yunsung
**arXiv:** [arxiv.org/abs/2612.17541](https://arxiv.org/abs/2612.17541)
**Summary:** CollaParte tests whether a robot arm can coordinate with a partner that follows the same trajectory but pauses or moves at a different speed. The authors find that action chunks can teach policies to move before a partner is ready, and a change to the training targets raised physical-robot success under an eight-second pause from 22% to 50%.

---

### 5. Action-Conditioned Video World Model as a Generalist Robotic Data Platform
**Authors:** Jin, Weiyang, Wu, Haoyu, Zhang, Songchun, Zhuang, Jun-hao, Li, Yaowei, Su, Zihan, Li, Yuming, Li, Haoran, Lian, Xinyu, Ma, Xiaoxiao, Xu, Sihan, Liu, Shuai, Huang, Haoyang, Xue, Zeyue, Duan, Nan, Liu, Xihui
**arXiv:** [arxiv.org/abs/2612.18985](https://arxiv.org/abs/2612.18985)
**Summary:** Echo-RoboWorld uses an action-conditioned video model to generate robot head-camera clips paired with the original commanded motions and their provenance, but without labeling the clips as task successes. More generated data reduced held-out action loss during pretraining, while a fine-tuning pilot found that modest replacement of simulator views helped clean performance and larger shares hurt it.

---

### 6. SuperArt: Articulated Object Decomposition with Consistent Superquadrics
**Authors:** Lee, Daeun, Seo, Minkyun, Novello, Tiago, Fedele, Elisabetta, Park, Jaesik, Engelmann, Francis
**arXiv:** [arxiv.org/abs/2612.10413](https://arxiv.org/abs/2612.10413)
**Summary:** SuperArt jointly models the shape and motion of articulated objects from point clouds observed in multiple poses, using geometric primitives called superquadrics. On PartNet-Mobility, it produced more consistent geometry across poses than per-pose methods and estimated articulation more accurately than baselines without geometric primitives.

---

### 7. StreamJIT: Duplex inference for Timely Proactive Video Interaction
**Authors:** Yang, Xuyi, Wang, Xiaohan, Zhang, Wenhao, Wang, Chenlong, Xu, Ziyu, Kwan, Hohin, Ji, Zheng, Yang, Songlin, Rao, Anyi
**arXiv:** [arxiv.org/abs/2612.15490](https://arxiv.org/abs/2612.15490)
**Summary:** StreamJIT prepares candidate answers while watching a video stream and separately learns when to send a notification. On the authors’ monitoring benchmark, it fulfilled 38.96% of requests versus 15.58% for its backbone, accounting for missed events, timing, and extra notifications.

---

### 8. CoWISE: Jointly Training LLM Agents and World Models to Express and Use World Information
**Authors:** Zong, Qing, Guo, Yue, Tang, Zecong, Gao, Yisen, Liu, Jiayu, Liu, Yuxuan, Zhang, Zhanqiu, Guo, Yiwen, Song, Yangqiu
**arXiv:** [arxiv.org/abs/2612.18226](https://arxiv.org/abs/2612.18226)
**Summary:** CoWISE trains an LLM agent and a world model together, using task outcomes to teach the world model which predictions help the agent choose its actions. Using shared backbones of 7 or 9 billion parameters, it outperformed the tested baselines and many frontier API models across four benchmarks.

---

### 9. Qwen-Image-2.1: A General, Fast, and Strong Open Image Generation Foundation Model
**Authors:** Yin, Shengming, Liu, Zhening, Tang, Ningyuan, Zhang, Zekai, Zhang, Yanran, Zhu, Chenyang, Yan, Kun, Xu, Xiao, Li, Jiahao, Gao, Kaiyuan, Chen, Yuxiang, Zhang, Jie, Chen, Xiaoyue, Zhou, Zikai, Jiang, Lihan, Zhou, Donghao, Cao, Shuo, Liu, Zihao, Zhao, Binxuan, Wang, Jiahao, Ai, Qihang, Song, Rui, Wang, Yitong, Wang, Zhendong, Shu, Yan, Li, Zhouyang, Li, Niantong, Qiao, Weixu, Hu, Guangzheng, Wei, Hu, Wang, Yanan, Zhao, Bing, Mao, Yunfei, Wang, Siyu, Chen, Hongqing, Si, Chang, Ruan, Zhixiang, Wang, Xing, Chen, Langshi, Yuan, Man, Li, Deqing, Wu, Yujia, Jiang, Keyue, Wang, Xingrui, Zhou, Kuan, Wu, Yu, Meng, Hao, Sun, Xiaofei, Ni, Na, Liu, Zenan, Wen, Tingkun, Xu, Xiaoxiao, Qu, Lin, Liu, Dayiheng, Yang, An, Zong, Fei, Shi, Hongzhu, Xu, Hai, Wang, Wei, Zhang, Yichang, Wang, Jiamang, Ni, Lionel M., Shum, Heung-Yeung, Zheng, Bo, Wu, Chenfei
**arXiv:** [arxiv.org/abs/2612.18943](https://arxiv.org/abs/2612.18943)
**Summary:** Qwen-Image-2.1 combines text-to-image generation, single- and multi-image editing, and transparent image generation in one model. Its attention design reuses the cache for reference images and instructions across denoising steps, delivering a reported 6.70× speedup over full attention with eight 1024×1024 references.

---

### 10. RSI-Compass: An Extensible Framework for Evaluating Autonomous Research, Self-Improvement, and Recursive Self-Improvement
**Authors:** Gu, Lucian, Liu, Hugo, Yang, Phoenix, Pan, Qianjun, Liu, Harold, Zhao, Daniel, Li, Tong, Ye, Bob, Lin, Cyrus, Xu, Gilfoyle, Qiao, Yan, Ou, Orleans, Chen, Kai
**arXiv:** [arxiv.org/abs/2612.18769](https://arxiv.org/abs/2612.18769)
**Summary:** RSI-Compass benchmarks autonomous research and whether agents improve on subsequent research tasks under leakage controls. Across six research systems and three self-evolution approaches, the authors found that some updates improved long-horizon tasks, while aggressive changes could hurt transfer to larger models or different environments.

---

### 11. SiliconCoder: Learning to Code Professionally across the Semiconductor Design Flow
**Authors:** Gao, Hongcheng, Wei, Yipeng, Li, Hongda, Zhou, Xinyi, Wen, Jianwei, Li, Yi, Sun, Shuo, Lei, Yu, Li, Weiheng, Wang, Yajiao
**arXiv:** [arxiv.org/abs/2612.09384](https://arxiv.org/abs/2612.09384)
**Summary:** SiliconCoder is a 27-billion-parameter coding model trained on automatically verifiable semiconductor engineering tasks selected to target gaps in its knowledge. It averaged 70.93% versus 52.47% for its base model across ten benchmarks spanning hardware design, circuit netlists, and design-rule scripts.

---

### 12. WaveRL: Reinforcement Learning for Expressive Speech Distillation in Large Audio Language Models
**Authors:** Liang, Tianle, Deng, Chong, Chen, Yifu, Ji, Shengpeng, Chen, Yijun, Lu, Jingyu, Chen, Qian, Li, Xiangang, Yang, Xiaoda, Pan, Changhao, Li, Yangzhuo, Zhuo, Fan, Zhao, Zhou
**arXiv:** [arxiv.org/abs/2612.18324](https://arxiv.org/abs/2612.18324)
**Summary:** WaveRL uses decoded waveforms to let speech models learn expressiveness from text-to-speech teachers that use different tokenizers. Experiments with two audio language models improved expressiveness scores while largely preserving general speech understanding and interaction.

---

### 13. Robota-RSI: Toward Unified Harness Pre-Training, Consolidation, and Post-Training for Robot-Use Agents
**Authors:** Liu, Yunze, Wang, Jing, Cao, Jin, Ge, Haonan, He, Wenkun, Zhang, Zhuoyang, Niu, Dantong, Liu, Yunong, Li, Boyi, Dong, Zhen, Zhu, Yuke, Fan, Linxi "Jim", Han, Song, Cai, Han
**arXiv:** [arxiv.org/abs/2612.13193](https://arxiv.org/abs/2612.13193)
**Summary:** Robota-RSI uses execution feedback to revise the instructions and tools surrounding a robot-use model without changing its weights, then packages reusable tool sequences as skills. The resulting harness raised Opus 5.5 success from 9.1% to 49.4% across 34 RoboDojo configurations and transferred to other models.

---

### 14. ResiSight: Adapting Decoders to Visual Token Compression via On-Policy Self-Distillation
**Authors:** Si, Jiatong, Liang, Zhengyang, Zhang, Zhihan, Liao, Lizi
**arXiv:** [arxiv.org/abs/2612.16368](https://arxiv.org/abs/2612.16368)
**Summary:** ResiSight teaches a vision-language decoder to work with fewer visual tokens by comparing teacher predictions made with the full and compressed inputs. It downweights targets that depend on missing evidence, improving benchmark results at 11.1% token retention and reducing some hallucinations at 1% retention.

---

### 15. Frame Attention: Frame-Aware Sparse Attention for Efficient Video Diffusion
**Authors:** Du, Jusen, Zhao, Yuyang, Cheng, Yu, Han, Song, Cai, Han
**arXiv:** [arxiv.org/abs/2612.16349](https://arxiv.org/abs/2612.16349)
**Summary:** Frame Attention computes exact attention for selected video blocks and uses templates learned offline to approximate the others. At roughly 10% exact attention, it delivered a reported 1.7× end-to-end speedup and the best overall VBench scores among the sparse methods tested.

---

### 16. Harnessing Intact Semantic Representation for Discrete Visual Generation
**Authors:** Pan, Yueming, Sun, Xiaolong, Bi, Tianci, Zhang, Yongjian, Fu, Jingwen, Feng, Ruoyu, Tu, Shuyuan, Zhang, He, Liu, Chang, Zheng, Nanning
**arXiv:** [arxiv.org/abs/2612.03282](https://arxiv.org/abs/2612.03282)
**Summary:** IRD jointly generates semantic representations and reconstruction latents, reusing predictions from the previous diffusion step to preserve semantic information as tokens are unmasked. The authors report a Fréchet Inception Distance of 1.17 on class-conditional 256×256 ImageNet generation, comparable with leading continuous diffusion methods.

---

### 17. LatentCommBench: Benchmarking and Diagnosing Latent Communication in Multi-Agent LLM Systems
**Authors:** Tao, Yicheng, Wang, Yitian, Liu, Haotian, Xu, Hongteng
**arXiv:** [arxiv.org/abs/2612.03355](https://arxiv.org/abs/2612.03355)
**Summary:** LatentCommBench compares seven methods for agents to exchange hidden states or attention caches, measuring performance, latency, and payload against single-model and text baselines. None beat those baselines on average; the strongest learned method trailed text by 11.81 points while transmitting about 12,700 times as much data.

---

### 18. Vibrics: Evaluating, Diagnosing, and Refining Video Generation Pipelines
**Authors:** Gao, Haowen, Chen, Haoran, Xie, Yuexiang, Wang, Can, Guo, Shasha, Pang, Liang, Lin, Xuanrui, Liu, Zhaoyang, Li, Yaliang, Shen, Huawei, Cheng, Xueqi
**arXiv:** [arxiv.org/abs/2612.12662](https://arxiv.org/abs/2612.12662)
**Summary:** Vibrics builds a rubric from each video request before examining outputs, then traces whether a requirement was lost during prompt rewriting or missed during generation. It matched expert video orderings 74.7% of the time on the reported evaluation and used its diagnoses to revise prompts and production plans.

---

### 19. Can We Linearize Transformers without Training? An Analysis of Random Feature Approximation for Attention Maps
**Authors:** Otsuka, Hikari, Chijiwa, Daiki, Fujiki, Daichi, Takeuchi, Susumu, Motomura, Masato
**arXiv:** [arxiv.org/abs/2612.18631](https://arxiv.org/abs/2612.18631)
**Summary:** The authors prove that unbiased random-feature approximations of the softmax attention kernel can incur unavoidable errors that grow exponentially even under practical input conditions. Their experiments show that a few large approximation errors can account for much of the downstream degradation in training-free linearization.

---

### 20. X-Live: Concurrent Speaking and Acting in Real-Time Voice Agents
**Authors:** Wu, Hengtao, Liu, Zhanxun, Wu, Ningkai, Duan, Yifan, Chen, Xie
**arXiv:** [arxiv.org/abs/2612.14829](https://arxiv.org/abs/2612.14829)
**Summary:** X-Live uses separate generation branches to speak with a user while issuing tool commands for background work. On AsyncVoiceBench, its benchmark for concurrent tasks and dialogue, it reached 0.470 Pass@1 versus 0.230 for the strongest external baseline.
