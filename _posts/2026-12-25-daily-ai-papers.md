---
title: "Daily AI Papers — December 25, 2026"
date: 2026-12-25
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-25/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - agent-evaluation
  - multimodal-models
  - world-models
---

### 1. 3DGameAgentBench: Evaluating Coding Agents under Changing Game Requirements
**Authors:** Yuanhang Xiao, Weijia Zhang, Qiyi Wang, Dongming Zhang, Zetao Lian, Ruiqi Chen, Yuhang Tian, Haozhe Wang, Haotian Ren, Honglin Lin, Huanxuan Liao, Zichen Xu, Xiatao Sun, Shuo Lu, Yunyi Yang, Juanxi Tian, Runkun Chen, Liyang Li, Jianyong Xia, Guangyue Peng, Cheng Yang, Fanjunduo Wei, Shijie Guo, Ellis Xu, Qiuhe Hong, Yanjie Liang, Chenxin Li, Ming Xu, Shubo Li, Zequn Xie, Haoyang Zhang, Guanyu Jiang, Qiliang Liang, Shuwen Xu, Haodong Li, Zhenheng Tang, Yanjun Zhao, Hao Wang, Xianpan Zhou, Dubing Chen, Zihan Wang, Weijie Wang, Pyuyi Chufeng Huang, Yifan Zhou, Hongbo Wang, Tianfu Wang, Hongshan Lin, Junwei He, Jianye Pang, Junyi Zhu, Yunhao Zhuang, Zenghao Guan, Wei Feng, Chunji Lv, Songhan Zuo, Xinyi Huang, Yuchen Li, Xiuyuan Zhu, Zihao Ji, Muzhen Cai, Siyuan Liang, Yuan Liu, Hao Wang, Haoning Xu, Xuanyi Liu, Junlong Li, Wenkui Yang, Yuzhe Zhang, Liyang Gao, Quan He, Siyuan Qiu, Juntao Li, Yupu Wang, Meng Liu, Ziyi Guo, Dehan Li, Jun Feng, Xiao Cui, Chenyue Wang, Junhao Shi, Bizhe Bai, Dongyang Chen, Jialin Zhang, Yuzheng Xu, Yifan Jiang, Jiehang Zhong, Diandian Zhang, Donghao Zhou, Yanzhe Liang, Chen Huang, Yucong Sun, Haojie Hu, Youxin Jiang
**arXiv:** [arxiv.org/abs/2612.41291](https://arxiv.org/abs/2612.41291)
**Summary:** 3DGameAgentBench tracks 65 browser-based 3D games through 529 user requests, testing both new requirements and earlier ones that still apply. Of 53 builds that passed every final-turn test, 25 failed at least one earlier test, and including earlier tests reversed the top two agent configurations.

---

### 2. Organizational AGI: From Autonomous Agents to Self-Evolving Organizations
**Authors:** Cheng Yang, Youjin Wang, Kun Liu, Haiyuan Wan, Xiang Liu, Yufei Lu, Taiheng Pan, Jieheng Zhang, Xingguo Xu, Xiao Sun, Xiaoying Tang, Jiaxuan Lu
**arXiv:** [arxiv.org/abs/2612.31967](https://arxiv.org/abs/2612.31967)
**Summary:** The paper proposes persistent agent organizations that can revise their roles, communication, and shared memory instead of relying on fixed pipelines. An analysis of 210 agent architectures and benchmarks finds benefits from adaptive coordination and shared rules, but performance drops on complex enterprise tasks and multi-year simulations.

---

### 3. ReSink: Why Retaining Recurrent State Breaks Attention Sinks in Hybrid LLM
**Authors:** Mingfei Lu, Xixuan Hao, Zinuo Li, Xichong Zhang, Zhuo Cai
**arXiv:** [arxiv.org/abs/2612.32186](https://arxiv.org/abs/2612.32186)
**Summary:** The authors find that keeping recurrent state while evicting cached attention entries can suppress attention sinks and trigger repetition in hybrid language models. ReSink resets the linear state only for the boundary token and reports stable generation at up to one million tokens with under 0.7% latency overhead and no extra KV slots.

---

### 4. Multivac-RSI: Enabling General Recursive Self-Improvement with a Unified Loop and Gate
**Authors:** Guanxu Chen, Qihao Lin, Jingyi Yang, Xiaoya Lu, Xuhao Hu, Bo Zhang, Xia Hu, Zhuan Shi, Jing Shao
**arXiv:** [arxiv.org/abs/2612.39353](https://arxiv.org/abs/2612.39353)
**Summary:** Multivac-RSI combines a loop that can revise its own search algorithms with a gate that mediates access to experimental environments. The authors demonstrate live algorithm changes across experiments in scientific discovery, computer use, robotic manipulation, and network optimization.

---

### 5. WorldVerse: Any Views To Compose, One World To Traverse
**Authors:** Yuxue Yang, Chenjie Cao, Yisu Zhang, Xuhui Zuo, Yuyang Yin, Junta Wu, Lue Fan, Chunchao Guo, Tengfei Wang, Zhaoxiang Zhang
**arXiv:** [arxiv.org/abs/2612.39578](https://arxiv.org/abs/2612.39578)
**Summary:** WorldVerse uses video diffusion to generate isolated views and continuous camera paths within the same scene, conditioning on camera poses and optional 3D geometry. A four-step autoregressive variant supports streaming exploration, and experiments evaluate single-image traversal, novel-view synthesis, and enhancement of 3D Gaussian splats.

---

### 6. Omni-Agent: Harnessing Agents for Any Modality
**Authors:** Hao Fei, Mingyang Hao, Tianjie Ju, Bobo Li, Shengqiong Wu
**arXiv:** [arxiv.org/abs/2612.35524](https://arxiv.org/abs/2612.35524)
**Summary:** Omni-Agent gives existing language models file-specific perception operators and asks them to recheck the input when independent solution paths disagree. Across ten backbones, the authors report gains over a tools-only agent of 10.1 points in hard-task perception and 8.8 points in overall answer accuracy.

---

### 7. RSI-Galaxy: Evolve, Scale and Internalize Harness for General Agents
**Authors:** Yingxin Li, Mingqiao Liu, Kaiyu Jiang, Yiyang Fan, Muxi Diao, Lele Yang, Chunyang Li, Xikai Liu, Xiaohui Chen, Bin Wen, Tingting Gao
**arXiv:** [arxiv.org/abs/2612.41368](https://arxiv.org/abs/2612.41368)
**Summary:** RSI-Galaxy adapts an agent's prompt, planning, tools, memory, and context compaction to each task, then fine-tunes one model on successful traces. Its evolved training traces covered 79.5% of the training pool versus 47.8% for static pass-at-four sampling, and the resulting model improved on all three evaluated benchmarks.

---

### 8. LLaVA-OneVision-2.5: Towards Codec-Native Full-Frame-Rate Streaming Intelligence
**Authors:** Yin Xie, Yunyao Yan, Weisong Liu, Feilong Tang, Zijun Li, Kaicheng Yang, Yize Liu, Weiyang Jin, Xinjie Zhang, Xiaoyi Zhang, Xiangru Chen, Yifei Shen, Han Wang, Senqiao Yang, Ming Hu, Xiang An, Manyuan Zhang, Liangchen Liu, Ruqi Huang, Zheyu Yang, Zhangquan Chen, Yuwei Niu, Bin Qin, Zimin Ran, Sihan Xu, Zerui Chen, Xiuwei Zhao, Changrui Chen, Dehua Song, Keming Wu, De Song, Mengdi Xu, Zongyuan Ge, Ziwei Liu, Ziyong Feng, Jiankang Deng
**arXiv:** [arxiv.org/abs/2612.38897](https://arxiv.org/abs/2612.38897)
**Summary:** LLaVA-OneVision-2.5 uses video-codec information to select visual tokens and can keep processing incoming frames while generating a response. Its 9B model beat a uniformly sampled Qwen baseline on 22 of 23 offline video benchmarks, and concurrent inference reduced peak frame delay from 25.2 seconds to 187 milliseconds in a one-frame-per-second test.

---

### 9. RSIBench: Can AI Agents Improve Their Own Harnesses?
**Authors:** Yuxuan Zhang, Haoxiang Cao, Weicheng Gu, Weichu Xie, Hao Zhang, Yiwen Xie, Zhishang Xiang, Junwen Miao, Dingjie Song, Zining Huang, Liya Zhu, Jiarong Liang, Cong Wei, Rui-Jie Zhu, Ruoxi Ning, Haohang Huang, Xuan Lu, Wenlong Deng, Jingzhe Ding, Yifu Luo, Zehao Jin, Zelin Zhao, Hao Yu, Shukai Liu, Siwei Wu, Zhiheng Lyu, Jiajun Shi, Yu Wang, Yueyang Wang, Yuxuan Wu, Jingyuan Zhang, Han Zhou, Penghui Du, Xingwei Qu, Haodong Duan, Ziyang Wu, Cheng Luo, Jun Feng, Yuyu Zhang, Mohan Zhang, Xiaoyu Shen, Yaxin Du, Chengyi Yang, Zhiling Yan, Yuwen Li, Haotian Luo, Xian Wu, Jiajun Wu, Shaoyong Li, Yipeng Zhu, Zhengkang Guo, Tuney Zheng, Jian Yang, Yuhao Wu, Chenghua Lin, Ge Zhang, Dongfu Jiang, Ping Nie, Rui Meng, Wenhu Chen, Shen Yan, Kelsey R. Allen
**arXiv:** [arxiv.org/abs/2612.41450](https://arxiv.org/abs/2612.41450)
**Summary:** RSIBench tests whether seven models can improve their own agent harnesses on 100 tasks while keeping model weights fixed, then checks whether the improvements transfer to held-out tasks. Claude Opus 5 gained 8.33 percentage points overall, while GPT-5.5 gained only 0.55 points and regressed on held-out science tasks.

---

### 10. PixRenderer: VAE-Free Streaming Generative Reference Rendering
**Authors:** Guian Fang, Dongyue Lu, Shengju Qian, Hanlin Chen, Dixuan Lin, Junchao Huang, Lutao Jiang, Yuchao Gu, Xin Wang, Mike Zheng Shou
**arXiv:** [arxiv.org/abs/2612.41443](https://arxiv.org/abs/2612.41443)
**Summary:** PixRenderer turns rough simulation inputs into streaming photorealistic video without a variational autoencoder at inference. At comparable quality to its VAE-based counterpart, the authors report twice the speed and nearly half the peak memory on one GPU, and 25.65 frames per second on two workstation GPUs.

---

### 11. MoRA-World: A World Robots Can Practice In
**Authors:** Ye Fang, Shuai Yang, Xin Ma, Yixuan Li, Dongzhou Cheng, Gengxiong Zhuang, Weizhi Xue, Taoran Yi, Owen Cheng, Xingwu Zhang, Maoke Yang, Weizhi Chen, Yuxi Wei, Fan Feng, Xiruo Wang, Yikai Kang, Biyin Feng, Yao Li, Chufeng Tang, Jiaxing Huang, Jie Gui, Wenyao Jin, Siyuan Dong, Tianwei Lin, Xiaoqing Ye, Tai Wang, Qingqiu Huang, Tong Wu
**arXiv:** [arxiv.org/abs/2612.40964](https://arxiv.org/abs/2612.40964)
**Summary:** MoRA-World combines explicit 3D guidance with a video model to predict how objects respond to robot actions and render synchronized head and wrist views. Across five tasks, policies trained or fine-tuned with its simulated trajectories and rendered observations raised mean real-robot success from 18% to 66%.

---

### 12. Polyphase Looped Language Models
**Authors:** Zekun Wang, Shijie Geng, Huiyuan Chen, Chuanneng Sun, Zekai Wang, Yingqiang Ge
**arXiv:** [arxiv.org/abs/2612.39608](https://arxiv.org/abs/2612.39608)
**Summary:** Polyphase looped language models predict by averaging the next-token distributions of several nearby latent states computed in one forward pass. Across models from 140 million to 1.3 billion parameters, this lowered validation loss and improved LAMBADA accuracy over a looped baseline with equal parameters and training tokens.

---

### 13. WAM Beats VLA on Most Tasks in a Controlled Comparison
**Authors:** Ying Wu, Boxuan Dong, Heshuai Li, Xuanchen Liu, Yuanhao Guo, Junyi Hu, Weijia Wu, Zhenxiong Tan, Weihao Yu
**arXiv:** [arxiv.org/abs/2612.41454](https://arxiv.org/abs/2612.41454)
**Summary:** The authors compare a world action model and a vision-language-action model using identically designed action heads, the same robot demonstrations, and the same training schedules. The world action model won 62 of 114 simulated tasks, with 20 ties, and trailed the comparison model when future-video supervision was removed.

---

### 14. Big Agent is Watching You: An Empirical Study of Things That Should Probably Not Work
**Authors:** Xilin Xia, Qianzhen Chen, Tianfu Wang, Zhezheng Hao, Ziyan Liu, Lixin Liu, Heying Chen, Yiyang Lu, Haochen Luo, Zishen Meng, Hongyuan Zhu, Liyi Chen
**arXiv:** [arxiv.org/abs/2612.39025](https://arxiv.org/abs/2612.39025)
**Summary:** BenchImpossible evaluates whether general-purpose coding agents can infer hidden information from recorded observations on 60 tasks across five settings. The strongest of 15 configurations averaged a 77.2% pass rate, and an audit found that some answers marked wrong still exposed substantial information.

---

### 15. Can Video Models Retake Dynamic Scenes from Extreme Viewpoints?
**Authors:** Wei Cao, Hao Zhang, Jiapeng Tang, Yuxuan Xue, Yulun Wu, Yingying Li, Ning Yu, Yaoyao Liu
**arXiv:** [arxiv.org/abs/2612.41441](https://arxiv.org/abs/2612.41441)
**Summary:** RetakeBench tests whether a video model can replay a dynamic scene from an extreme new viewpoint while preserving the moving subject. Across 83 cases and seven models, common video metrics sometimes rewarded outputs that missed the camera path or distorted the subject, whereas the proposed metrics agreed with human judgments.

---

### 16. Spatial Coding First Exam: Evaluating Native Spatial Coding of VLMs in Metric Space
**Authors:** Wanshui Gan, Jinghao Yan, Kaixu Chen, Xinyu Lian, Qiao Yu, Junjie Liu, Jinlong Jiang, Yingxiang Xu, Xueyuan Wei, Yixuan Yang, Xudong Xu, Peizhou Cao, Tao Lu, Linna Yin, Zhaoyang Lyu, Tianfan Xue, Bin Zhao, Chunhua Shen, Weinan Zhang
**arXiv:** [arxiv.org/abs/2612.39846](https://arxiv.org/abs/2612.39846)
**Summary:** Spatial Coding First Exam tests whether vision-language models can reconstruct scenes as executable 3D programs at metric scale. The authors report that adding depth improved reconstruction and downstream task success in simulation, and that trajectories planned in reconstructed scenes transferred to physical robot manipulation.

---

### 17. Human-Venus: A Vision-Language Model for Human-Centric Image and Video Understanding
**Authors:** Xiaoyang Yi, Wei Zhang, Qi Guo, Xiang Zeng, Tong Niu, Yuge Huang, Jian Liu, Weiqiang Wang
**arXiv:** [arxiv.org/abs/2612.32047](https://arxiv.org/abs/2612.32047)
**Summary:** Human-Venus trains a vision-language model to follow individuals across images and video and reason about their actions, interactions, and intentions. It ranked first overall on the new 5,000-question Individua benchmark and on seven of eight public human-centric benchmarks in the reported comparison.

---

### 18. Adaptive Gradient Descent Breaks the Silver Rate
**Authors:** Maxim Divilkovskiy
**arXiv:** [arxiv.org/abs/2612.38130](https://arxiv.org/abs/2612.38130)
**Summary:** The paper proves that a deterministic adaptive gradient descent method reaches a worst-case objective-error rate of O(T^(-51/40)) for smooth convex minimization using one first-order oracle call per step. The exponent of 1.275 exceeds the optimal fixed deterministic schedule's exponent of about 1.2716, establishing a polynomial separation.

---

### 19. Nesterov Policy Optimization
**Authors:** Yuzhong Zhao, Lingjie Jiang, Yilin Jia, Xun Wu, Daixuan Cheng, Tengchao Lv, Zhiliang Peng, Shaohan Huang, Li Dong, Lei Cui, Furu Wei
**arXiv:** [arxiv.org/abs/2612.41057](https://arxiv.org/abs/2612.41057)
**Summary:** Nesterov Policy Optimization regularizes off-policy reinforcement learning updates toward a moving anchor to manage stale asynchronous rollouts. In asynchronous FP4 experiments, the authors report better task accuracy than strong off-policy baselines while keeping general-text perplexity close to the base model's.

---

### 20. From Parts to Sim: Bottom-Up Autoregressive Generation of Sim-Ready 3D Assets
**Authors:** Xinyu Lian, Jian Mao, Wanshui Gan, Jinghao Yan, Kaixu Chen, Manwen Liao, Weipeng Zhong, Qiao Yu, Yunsong Zhou, Jiafei Cao, Chunhua Shen, Guang Chen, Bo Dai, Zhaoyang Lyu
**arXiv:** [arxiv.org/abs/2612.39800](https://arxiv.org/abs/2612.39800)
**Summary:** The authors generate articulated simulation assets bottom-up, modeling detailed geometry separately from the rigid links, joints, and physical properties that govern motion. They report gains in geometry, articulation, and simulation executability, and show that robot policies trained with the assets transferred to real objects.
