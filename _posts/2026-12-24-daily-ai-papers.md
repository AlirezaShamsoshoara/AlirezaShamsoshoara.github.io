---
title: "Daily AI Papers — December 24, 2026"
date: 2026-12-24
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-24/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - agent-evaluation
  - agent-memory
  - robot-manipulation
---

### 1. WebsiteBench: Can AI Agents Rebuild Websites Through Browser Exploration?
**Authors:** Zhang, Yuxuan, Xie, Yiwen, Cao, Haoxiang, Li, Shaoyong, Zhang, Hao, Song, Dingjie, Miao, Junwen, Qu, Tianlin, Bai, Xinyang, Wu, Yuxuan, Liang, Jiarong, Cai, Songcheng, Shang, Qiulin, Lin, Qiqi, Zhu, Rui-Jie, Wei, Cong, Ning, Ruoxi, Wu, Ziyang, Wang, Yubo, Luo, Cheng, Xue, Haowen, Chen, Yanfu, Qiu, Yulin, Zhu, Liya, Wu, Zonglin, Zhu, Yipeng, Qin, Xinrui, Chen, Xiangchao, Zhao, Zelin, Huang, Zining, Wang, Yueyang, Jin, Zehao, Deng, Wenlong, Zhang, Jingyuan, Gao, Mingyang, Ding, Jingzhe, Qu, Xingwei, Shi, Jiajun, Wu, Keming, Jiang, Ziyan, Gu, Weicheng, Wu, Xian, Ma, Xueguang, Ma, Wentao, Lu, Yi, Zhang, Yuyu, Lin, Jimmy, Duan, Haodong, Meng, Rui, Zhang, Ge, Jiang, Dongfu, Chen, Wenhu, Nie, Ping, Yan, Shen, Allen, Kelsey R.
**arXiv:** [arxiv.org/abs/2612.39766](https://arxiv.org/abs/2612.39766)
**Summary:** WebsiteBench asks agents to explore 70 expert-built reference sites through a browser and create offline replicas without access to their source code. Across eight frontier models, hidden-test pass rates ranged from 7.3% to 26.1%, and even the best model passed only 21.8% of interactive-workflow tests.

---

### 2. Learning What to Remember: Dedicated Memory Writers for Long-Term AI Agents
**Authors:** You, Heng, Liu, Jinyi, Li, Haoran, Zhu, Yuanliang, Wei, Hao, Chen, Xiaoyong, Wu, Qiyu, Li, Dong, Zheng, Yan, Hao, Jianye
**arXiv:** [arxiv.org/abs/2612.37536](https://arxiv.org/abs/2612.37536)
**Summary:** MemoraX trains dedicated models to turn interaction histories into structured memories, using reinforcement learning to trade off downstream answer quality against memory length. On three internal monitoring sets, its efficiency-tuned writer used 52.1% fewer serialized memory tokens than its quality-tuned writer, with a 3.13-point drop in mean offline QA.

---

### 3. Parallelizing Flows for One-Pass Action Generation
**Authors:** Ji, Kangye, Zou, Yanze, Cui, Hanyun, Fang, Zhijian, Huang, Yuzhi, Jiang, Jingyan, Wu, Chenglei, Meng, Yuan, Wang, Zhi
**arXiv:** [arxiv.org/abs/2612.37079](https://arxiv.org/abs/2612.37079)
**Summary:** OneFlow advances several partially denoised robot action chunks in parallel so each replanning step can produce an executable chunk in one forward pass. The authors report matching or exceeding multistep policies on three robotics benchmarks and up to 30× faster end-to-end action generation with their optimized engine.

---

### 4. med-e1: Towards Building Action Infrastructure for Medical Agents by Recursive Self-Improvement
**Authors:** Xu, Huihui, Chen, Lei, Chen, Pengcheng, Chen, Yirong, Chen, Zhongxing, Chen, Ziyang, Du, Ye, Duan, Qi, Gao, Huachen, Gao, Shujian, Gu, Yun, Hu, Xiaolong, Huang, Jinhai, Ji, Changkai, Ji, Yuanfeng, Jiang, Mingyang, Li, Jialu, Li, Kexin, Li, Tianbin, Li, Wei, Li, Xiaomeng, Liang, Buwen, Liang, Cheng, Lin, Wenjian, Liu, Xinyao, Lyv, Sisuo, Ma, Chenglong, Nie, Yuanpeng, Ning, Rui, Qi, Yifan, Qin, Xiaoxiao, Shang, Zhiwei, Shi, Jie, Song, Shanshan, Tan, Bowen, Tang, Cheng, Tang, Wenhao, Wang, Hongqiu, Wang, Shujun, Wang, Siqi, Wang, Zheng, Xiahou, Jinxuan, Xu, Xiaobin, Yan, Jiangtao, Yan, Qiujuan, Yang, Mei, Zhao, Guoli, Huang, Ziyan, He, Junjun, Yu, Yizhou
**arXiv:** [arxiv.org/abs/2612.35112](https://arxiv.org/abs/2612.35112)
**Summary:** med-e1 builds a plugin library that pairs stepwise clinical workflows with 15 tools for consulting 75 reference sources, using validation tasks to decide which revisions to retain. The authors report that the resulting plugins improved three medical benchmarks over the same agent without plugins and transferred to models from other families.

---

### 5. Concentrated Gradients Amplify Forgetting: Dominant-direction Projection for Continual Multimodal Learning
**Authors:** Huang, Chengxiang, Zhang, Haopeng, Han, Yuzhe, Dai, Rui, Liu, Kaikui, Chu, Xiangxiang, Koniusz, Piotr
**arXiv:** [arxiv.org/abs/2612.32044](https://arxiv.org/abs/2612.32044)
**Summary:** The authors find that continual multimodal instruction tuning can erase prior skills when updates concentrate on a narrow set of parameters shared across tasks. DiGPro attenuates dominant directions from recent gradients and reduces forgetting on cross-modal and vision-centric benchmarks without storing old task data.

---

### 6. Agent-Venus: Advancing the Capability-Safety Frontier in Efficient Agentic Intelligence
**Authors:** Venus Team, Chen, Weizhi, Dai, Sunhao, Deng, Yong, Ding, Jigang, Gao, Changlong, Gao, Xuanang, Gu, Zhangxuan, Guo, Yuan, Huang, Weitong, Jiang, Jianrong, Li, Runze, Qu, Changle, Shen, Shuheng, Shi, Xinyan, Tang, Minghao, Tong, Qiao, Wang, Guoqing, Wang, Wei, Wu, Xiaofeng, Yang, Hexiong, Zhang, Changshuo, Zhang, Yunzhu, Zhou, Beitong, Zhou, Jing, Cui, Shiwen, Deng, Xinhao, Du, Xiaohu, Du, Yanrui, Fang, Yue, Guo, Zichun, Liu, Chunya, Liu, Yuxuan, Ma, Jianan, Mao, Hongliang, Qing, Yuqi, Shao, Shuo, Shi, Wujun, Sun, Yuhao, Wang, Qiwen, Wen, Ming, Wu, Jialin, Xu, Zhuoer, Yan, Zihan, Yang, Kun, Yi, Sibo, Yin, Shenglin, Zhang, Yitong, Zhao, Zhe, Lin, Jinzhen, Yu, Nanjun, Zeng, Wenliang, Zhang, Lianrun, Meng, Changhua, Wang, Weiqiang
**arXiv:** [arxiv.org/abs/2612.39625](https://arxiv.org/abs/2612.39625)
**Summary:** Agent-Venus trains two mixture-of-experts agents to distinguish authorized actions from risky ones while learning to complete long-horizon tasks. The larger model, with 6B active parameters, led the evaluated baselines on 18 of 20 capability benchmarks, and both models led the authors’ aggregate of 10 agent-safety benchmarks.

---

### 7. EmbodiGrade: Benchmarking Embodied Generalization from Lab Skills to Real-World Works
**Authors:** Yang, Heqing, Yi, Yang, Bai, Zitong, Yin, Xuanyu, Chen, Fengjiao, Tang, Zhe, Lv, Qi, Niu, Minzhe, Wang, Ziwen, Cao, Xuezhi, Huang, Linjiang, Liu, Si
**arXiv:** [arxiv.org/abs/2612.34004](https://arxiv.org/abs/2612.34004)
**Summary:** EmbodiGrade tests robot generalization across 568 lab tasks and 50 real-work tasks in zero-shot, few-shot, and in-context settings. In evaluations of 21 models, unfamiliar object positions and actions caused the most difficulty in the lab, while real tasks remained difficult to complete safely and efficiently.

---

### 8. Touch-AoE: Joint Tactile and Geometric Modeling of Egocentric Hand Manipulation
**Authors:** Yang, Yifan, Jin, Yanlin, Yang, Bowen, Wang, Yunliang, Li, Zishuo, Zhou, Zhaowen, Miao, Changtao, Zhang, Zhao, Zhang, Qun, Xu, Yingtian, Zhang, Bo, Li, Zhe, Zhu, Kai
**arXiv:** [arxiv.org/abs/2612.37032](https://arxiv.org/abs/2612.37032)
**Summary:** Touch-AoE synchronizes egocentric video, motion capture, and tactile gloves to train a model that predicts hand pose, contact, and relative tactile response from four RGB frames. The paper evaluates across 14 datasets and tests whether the resulting annotations help tactile forecasting on a physical dexterous hand.

---

### 9. WorldRUA: Zero-Shot Robot-Use Agents with a Built-in World Model
**Authors:** Wu, Guangyang, Qin, Zhibin, Luan, Wenting, Song, Xiufeng, Li, Wenzhen, Wang, Xinchao, Zheng, Yongbin, Liu, Xiaohong
**arXiv:** [arxiv.org/abs/2612.38306](https://arxiv.org/abs/2612.38306)
**Summary:** WorldRUA maintains a scene model to rehearse proposed actions before moving a robot, requesting a new camera view when it lacks enough evidence. It achieved 90.6% success versus 85.0% on RoboTwin with the same underlying agent model and completed 8 of 12 real dual-arm trials versus 5 for the best prior robot-use agent tested.

---

### 10. LiveGeneBench: Evaluating Autonomous AI Agents on Prospective Human Genetic Discovery and Mechanistic Translation
**Authors:** Lu, Shuqi, Xiao, Hongwang, Wang, Hui, Liu, Haotian, Yue, Angxiao, Li, Chaofan, Cheng, Si, Liu, Rong, Jiang, Minghui, Xu, Hongteng, Ye, Qiwei, Liu, Zheng
**arXiv:** [arxiv.org/abs/2612.34691](https://arxiv.org/abs/2612.34691)
**Summary:** LiveGeneBench tests AI agents on 71 human-genetics tasks derived from later discoveries while limiting their reference knowledge to sources from before 2022. The strongest system passed 53.8% of the 65 tasks that required both a correct prediction and a mechanistic explanation.

---

### 11. Confucius4-T3PO: simulTaneous Translation via pareTo Policy Optimization
**Authors:** Wu, Lixin, Liu, Yunfei, Cheng, Qiao, Duan, Yitao
**arXiv:** [arxiv.org/abs/2612.36232](https://arxiv.org/abs/2612.36232)
**Summary:** Confucius4-T3PO uses streaming supervision and preference-aware reinforcement learning to balance translation quality against how long a system waits before emitting text. On the ACL 60/60 English–Chinese benchmark, it achieved 86.95 COMET at a mean source-segment length of 4.50 words, or 85.65 COMET at 2.82 words in its lower-latency setting.

---

### 12. See2Work: Benchmarking Working Agents in Realistic Visual Workspaces
**Authors:** Fang, Zhen, Liu, Xinyu, Zhang, Zhiming, Zhu, Yiran, Su, Qisheng, Li, Haodong, Lv, Yongxuan, Liu, Ziyan, Shi, Kou, Ye, Yixuan, Chen, Zehui, Chen, Lin
**arXiv:** [arxiv.org/abs/2612.39200](https://arxiv.org/abs/2612.39200)
**Summary:** See2Work evaluates agents on 120 tasks across nine occupations, asking them to turn visual evidence into usable work products. Across nine model and harness configurations, agents passed 46.3% to 68.9% of rubric checks, but met every criterion on only 2.5% to 11.7% of tasks.

---

### 13. One Calibration, Many Requests: Amortized Black-Box Multimodal Jailbreaking via Cross-Model Refusal Coordinates
**Authors:** He, Mengqi, Shen, Xin, Tian, Xinyu, Zou, Shu, Ni, Jinhong, Zhang, Linwei, Yang, Zhaoyuan, Li, Xuesong, Zhang, Jing
**arXiv:** [arxiv.org/abs/2612.30987](https://arxiv.org/abs/2612.30987)
**Summary:** The paper studies how reliably multimodal models maintain refusals when tested across different architectures and requests. The authors find that the failure mode can persist on previously unseen architectures, highlighting a blind spot in evaluations that test only one model or one request at a time.

---

### 14. ZPressor++: Adaptive Bottleneck-Aware Compression for Scalable Feed-Forward NVS
**Authors:** Wang, Weijie, Chen, Donny Y., Zhang, Zeyu, Shi, Duochao, Liu, Akide, Wu, Biao, Cai, Jianfei, Zhuang, Bohan
**arXiv:** [arxiv.org/abs/2612.38455](https://arxiv.org/abs/2612.38455)
**Summary:** ZPressor++ compresses encoded input views for novel-view synthesis without needing camera poses or rebuilding the compression for each target view. Across six backbones and tests with up to 120 views, it prevented out-of-memory failures and improved reconstruction fidelity while accelerating dense latent rendering.

---

### 15. Did Your LLM Really Forget? Measuring Factual Recall During LLM Post-Training
**Authors:** De Min, Thomas, Kopiczko, Dawid J., Lathuilière, Stéphane, Ricci, Elisa, Mancini, Massimiliano, Asano, Yuki M.
**arXiv:** [arxiv.org/abs/2612.38888](https://arxiv.org/abs/2612.38888)
**Summary:** Repeated sampling across intermediate checkpoints shows that individual facts can disappear and reappear during LLM post-training even when aggregate recall is stable. The authors find that sampling noise explains many apparent losses and propose a lower-bound measure of factual loss in bits.

---

### 16. Imagining: Text-Only Training for Streaming Omni-Modal Interaction
**Authors:** He, Haolin, Dai, Zheqi, Feng, Yuan, Huang, Kexin, Shi, Yudi, Chen, Qi, Yang, Dongchao, Jiang, Ziyue, Yang, Qize, Hu, Hangrui, Chu, Yunfei, Kong, Qiuqiang
**arXiv:** [arxiv.org/abs/2612.38500](https://arxiv.org/abs/2612.38500)
**Summary:** Imagining fine-tunes the language component of Qwen3-Omni on 36,000 text-only dialogues that teach it when to answer or stay silent during a stream. At inference the original encoders handle real audio and video, and the resulting model beat four open-source streaming systems on five of six benchmarks.

---

### 17. JevBot: Embodied Decision Models as Efficient Robot-Use Agents
**Authors:** Zhang, Tianshan, Chawla, Arsh, Zhao, Akira, Yang, Yue, Tang, Hao, Zhang, Zeyu
**arXiv:** [arxiv.org/abs/2612.38446](https://arxiv.org/abs/2612.38446)
**Summary:** JevBot replaces lengthy text reasoning with a single forward pass that predicts a robot arm’s next keyframe for a motion planner. It reached 59.1% success on RLBench-18 at 0.331 seconds per round on one A800 and completed 100 of 120 physical trials without training on real-robot data.

---

### 18. Memory as Program: Should Agents Run Their Experience Instead of Rereading It?
**Authors:** Tang, Tianyi, Li, Yuyang, Shao, Jie-Jing, Yin, Haiyan
**arXiv:** [arxiv.org/abs/2612.38570](https://arxiv.org/abs/2612.38570)
**Summary:** MemAP lets an agent apply prior experience through executable decision rules rather than relying on memories retrieved as text. On WebArena it achieved 61.9% success with GPT-4o and 68.7% with GPT-5, and its ablations favored executing the same experience over adding it to the prompt.

---

### 19. SunyaWM: Dissolving Platonic Forms into Co-Arising State-Action Flow
**Authors:** Park, Taekhyun, Kim, Minseop, Sim, Sunghyun, Bae, Hyerim
**arXiv:** [arxiv.org/abs/2612.38982](https://arxiv.org/abs/2612.38982)
**Summary:** SunyaWM jointly infers missing visual states and actions to plan from current and goal images, then predicts the outcomes of its proposed plans. It reached 90.8% mean success across seven settings versus 85.1% for the strongest baseline, using a more compact latent space.

---

### 20. Memor: Scaling Flexible Memory Decoding for Spatial Intelligence
**Authors:** Keetha, Nikhil, Zhang, Yuchen, Schönberger, Johannes, Zauss, Duncan, Lopez-Antequera, Manuel, Khurana, Mehar, Jariwala, Darshil, Jeon, Minsik, Sharma, Saksham, Karhade, Jay, Alama, Omar, Bertoni, Lorenzo, Pan, Linfei, Sheridan, Kevin, Vuong, Khiem, Zhou, Jensen, Richardt, Christian, Hedman, Peter, Bulò, Samuel Rota, Tulsiani, Shubham, Scherer, Sebastian, Wang, Wenshan, Ramanan, Deva, Kontschieder, Peter
**arXiv:** [arxiv.org/abs/2612.38632](https://arxiv.org/abs/2612.38632)
**Summary:** Memor builds a shared scene memory from images using pose and geometry pretraining, then freezes the backbone and trains task-specific decoders. Its 6B version matched or exceeded structure from motion on reconstructions with up to 2,048 views, and its decoders rivaled specialized systems across four spatial tasks.
