---
title: "Daily AI Papers — December 19, 2026"
date: 2026-12-19
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-19/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - agent-evaluation
  - model-efficiency
  - embodied-ai
---

### 1. FEAL: The First Exam for Agentic Laboratories
**Authors:** Renxiong Wang, Jingxuan Fan, Xueying Ding, Harish Adsule, Summer Eunhyung Ann, Yiran Cheng, Emma Covey, Xiangfeng "William" Deng, Yusong "Sebastian" Deng, Kelsey Fu, Ya Gao, Austin Granmoe, Yuxin Guo, Tianyu Jia, Jessica Karaguesian, Jeehyun Kim, Binxu Li, Jianhui Li, Pei Li, Shun Li, Xinhui Li, Jikai Liu, Sheng Liu, Shufeng Liu, Yilin Lu, Zheqi Lyv, Shihan Ma, Georgie Nahass, Jun Ni, Yang Ouyang, Tong Shen, Deying Song, Xiaoyu Song, Fang Sun, Mo Sun, Jing Tang, Andy Poyi Tsai, Yuxuan Wang, Nathan Webb, Yuanyuan Wei, Yuyang Zhang, Zixuan Zhang, Yilin Zhao, Wenhan Zheng, Zeru Zhu, Xingang Guo, Weijun Luo, Jimmy Feng, Feyza Akyurek, Minglai Yang, Kaiwen Zhou, Chen Yang, Jianhong Tu, David Lee, Nathan S. Babcock, Vincent Clark, Ning Ding, Alexander Droster, Ben M. J. Lancaster, Jun Park, Grace Perry, Atul Pradhan, Jongmin Sung, Abril Herrlein, Oscar Kavanagh, Lisiman Hua, Charles Blanluet, Milo Chamberlin, Hyeongrak Choi, Le Cong, Dario Farina, Peng Gao, Quanquan Gu, Zihuai He, Liangbing Hu, Na Li, Xi Ling, Ji Liu, Mengxia Liu, Shilong Liu, Chuck Ng, Chenxi Qiu, Homa Rashidisabet, Dan Roth, Yinming Shao, Cong Su, Shuo Sun, Yizhou Sun, Chunsheng Wang, Fei Wang, Haozhe "Harry" Wang, Mengdi Wang, Wei Wang, Ying Wang, Di Wu, Shize Yang, Chengxi Zang, Xiuquan Zhou, Christy Li, Chenguang Wang, Darvin Yi, Tong Zhao, Yuan "Emily" Xue
**arXiv:** [arxiv.org/abs/2612.25628](https://arxiv.org/abs/2612.25628)
**Summary:** FEAL tests whether scientific agents can choose informative measurements, identify unreliable evidence, and stop safely in virtual experiments based on real lab recordings. Across 90 experiment families, the best model passed every instance in just 15 families, and a separate audit found safety violations in 6.4% of runs.

---

### 2. EMCoP: Efficient Multi-Task Cooperative Perception
**Authors:** Advait Gupta, Hasin Us Sami, Basak Guler, Hang Qiu, Srikanth Krishnamurthy, Amit Roy-Chowdhury
**arXiv:** [arxiv.org/abs/2612.29142](https://arxiv.org/abs/2612.29142)
**Summary:** EMCoP trains one reinforcement learning policy to decide what connected vehicles should share across multiple perception tasks, based on how the information affects path planning. On V2X-Sim, selective sharing cut communication volume by up to 73% compared with broadcasting all task information.

---

### 3. In-Context Learning as a Rehearsal of Recovery for Depth Pruning
**Authors:** Geewook Kim, Sangdoo Yun
**arXiv:** [arxiv.org/abs/2612.29360](https://arxiv.org/abs/2612.29360)
**Summary:** The authors use a model’s ability to learn from examples in its prompt to predict which transformer blocks it can lose and still recover after fine-tuning. Across more than 1,600 prune-and-repair runs, the probe predicted post-repair quality better than scores based only on immediate damage.

---

### 4. Training at the Capability Frontier: Self-Improving Search Agents via Policy-Guided Task Synthesis
**Authors:** Siqi Miao, Xuehan Xiong, Youbao Tang, Bo Wu, Pan Li, Ting Yu
**arXiv:** [arxiv.org/abs/2612.28290](https://arxiv.org/abs/2612.28290)
**Summary:** Cirrus-Search-35B uses its own searches to identify questions that remain challenging as training progresses, with a local corpus of 645 million documents to keep repeated searches affordable. The authors report that a second reinforcement learning round raised internal evaluation accuracy from 69.6% to 73.1%, and the final model scored 85.6% on live BrowseComp.

---

### 5. Weir: Elastic Serving of Test-Time Search under Quality-Aware SLOs
**Authors:** Sukmin Cho, Seungjae Lim, Sangjin Choi, Hyunsu Ye, Wooseok Gwak, Sumin Lee, Youngjin Kwon
**arXiv:** [arxiv.org/abs/2612.28028](https://arxiv.org/abs/2612.28028)
**Summary:** Weir adapts the compute budget for LLM test-time search to current load without modifying the search program or the serving engine. Across four search programs, the authors report up to twice the rate of correct answers delivered by the deadline compared with existing systems under load.

---

### 6. OctoPhys: Orthogonal Disentanglement of Concurrent Events for Physically Plausible Video Generation
**Authors:** Tahira Kazimi, Connor Dunlop, Shubhankar Borse, Munawar Hayat, Fatih Porikli, Pinar Yanardag
**arXiv:** [arxiv.org/abs/2612.29445](https://arxiv.org/abs/2612.29445)
**Summary:** OctoPhys trains video generators to model simultaneous physical events separately so that one event’s effects are not incorrectly assigned to another object. The authors report improved physical plausibility across three benchmarks and release a benchmark focused on concurrent events.

---

### 7. Generative Verification of Evolving Code States for Early Feedback and RL Rewards
**Authors:** Zihan Ma, Taolin Zhang, Jiahao Wang, Shudong Liu, Jiashuai Liu, Yifei Li, Zhuoyi Lin, Minnan Luo
**arXiv:** [arxiv.org/abs/2612.29253](https://arxiv.org/abs/2612.29253)
**Summary:** CodeVerifier predicts whether partial edits or complete programs are likely to work and points to lines relevant to a repair before full tests are run. On residual LiveCodeBench errors, the authors report that one judgment from their 9B model matched the error detection of eight additional tests.

---

### 8. Benchmarking Embodied Fluid Intelligence
**Authors:** Boyang Deng, Carl Vondrick, Raja Giryes, Santhosh Kumar Ramakrishnan, Kevin Chen, Gordon Wetzstein, Philipp Krähenbühl, Vladlen Koltun
**arXiv:** [arxiv.org/abs/2612.29393](https://arxiv.org/abs/2612.29393)
**Summary:** Flint presents 283 simulated physical puzzles in which agents must infer an objective from first-person views and manipulate the environment to achieve it. The authors report a 98.1% success rate for the strongest tested model, versus 92.9% on average for human testers.

---

### 9. Ageval: Composable and Durable Framework for Evaluating Long-Running Agents
**Authors:** Junhao Zhuo, Yuchen Yan, Luhao Zhu, Xinyin Ma, Kaitao Song, Xudong Cai, Xinyu Dong, Weiming Lu, Jun Xiao, Yueting Zhuang, Yongliang Shen
**arXiv:** [arxiv.org/abs/2612.28044](https://arxiv.org/abs/2612.28044)
**Summary:** Ageval separates benchmark tasks, model configurations, execution environments, and agent harnesses while recording both activity logs and filesystem snapshots. At a 10% injected request fault rate, its recovery mechanism completed 75.6% of tasks, compared with 33.3% and 37.8% for two baselines that restarted from scratch.

---

### 10. Unlimited SVG Works: Trace On - Projection of Visual Worlds into SVG-Anything
**Authors:** Fanfan Liu, Youyang Yin, Mingxin Huang, Jinyue Chen, Xin Zhao, Kangheng Lin, Yichen Zhang, Zefeng Zhang, Shuaiyi Nie, Zhenyu Zhang, YY
**arXiv:** [arxiv.org/abs/2612.24780](https://arxiv.org/abs/2612.24780)
**Summary:** Unlimited SVG maps complex images to editable graphical primitives and compositional layers using a 3B mixture-of-experts model with 0.5B active parameters. It scored 68.6 on the authors’ benchmark of 500 images across 15 visual categories, behind two frontier models but ahead of the other baselines highlighted in the abstract.

---

### 11. What to Trust, What to Learn: A Grounded Learning Curriculum for Self-Evolving Large Multimodal Models
**Authors:** Ritesh Thawkar, Sara Ghaboura, Omkar Thawakar, Salman Khan, Fahad Shahbaz Khan, Jorma Laaksonen, Rao Muhammad Anwer
**arXiv:** [arxiv.org/abs/2612.29446](https://arxiv.org/abs/2612.29446)
**Summary:** The authors show that question generators and solvers sharing a backbone can reinforce each other’s errors during multimodal self-training. Replacing solver consensus with answers grounded by a frozen visual detector and rewarding useful questions raised average Qwen3.5-9B accuracy from 75.58% to 78.61% across 11 benchmarks.

---

### 12. A²-JEPA: From Continuation to Consequences, Learning Action Dynamics in JEPA World Models
**Authors:** Jin Li, Yijun Shen, Mingxi Huang, Boyao Yang, Jingheng Ma, Zhiwei Yu, Sen Cui, Changshui Zhang
**arXiv:** [arxiv.org/abs/2612.28528](https://arxiv.org/abs/2612.28528)
**Summary:** A²-JEPA learns the consequences of actions by collecting demonstrations with varied actions and training its representation to predict which action was taken. Across seven Meta-World tasks, the authors report that success on goals beyond expert trajectories rose from 23.9% to 71.9%.

---

### 13. Rethinking Exploration in Online RL with Diffusion-Based Robot Policies
**Authors:** Zeeshan Khan, Javier Alejandro Lopetegui Gonzalez, Paul Pacaud, Shizhe Chen, Cordelia Schmid
**arXiv:** [arxiv.org/abs/2612.17766](https://arxiv.org/abs/2612.17766)
**Summary:** PACE-GRPO concentrates exploration for diffusion-based robot policies by applying temporally consistent changes to output actions during a short part of each episode. The authors report better results than prior approaches on three simulation benchmarks and in real-robot evaluations spanning grippers and dexterous hands.

---

### 14. Joint Discrete Diffusion
**Authors:** Andreas Bjerregaard, Ole Winther
**arXiv:** [arxiv.org/abs/2612.29437](https://arxiv.org/abs/2612.29437)
**Summary:** JoDD adds a small prediction head to frozen language diffusion models so they can sample missing tokens jointly instead of treating each position independently. Across four backbones, the authors report better generation quality than native decoding with half the steps and 1.9× the throughput.

---

### 15. A Fusion of Minds: Multi-Teacher On-Policy Distillation across Dynamic Depth
**Authors:** Runyang You, Zhiyuan Liu, Juntao Cheng, Tiezheng Yu, Yongqi Li, Wenjie Li
**arXiv:** [arxiv.org/abs/2612.28238](https://arxiv.org/abs/2612.28238)
**Summary:** Depth-MOPD distills several reinforcement learning specialists into one student by supervising selected intermediate layers as well as final outputs. Across two model families and three sizes, it closed roughly 90% of the base-to-specialist gap, and selecting layers dynamically used 39.7% less training compute than full-depth supervision.

---

### 16. Suppressed, Not Removed: Clean Mentions of a Trigger Raise the Poisoning Threshold but Leave the Backdoor Hidden
**Authors:** Adilet Metinov
**arXiv:** [arxiv.org/abs/2612.29300](https://arxiv.org/abs/2612.29300)
**Summary:** The study finds that ordinary examples containing a trigger can suppress a language-model backdoor without removing it. The results warn that a model can appear clean under standard tests even when the underlying behavior remains.

---

### 17. PixelPrism: Efficient High-Res Pixel Diffusion with High-Fidelity Preview
**Authors:** Lehan Yang, Haitian Zheng, Zhifei Zhang, Daniel Lin, Yiwei Hu, Xin Lin, Zhe Lin, Sheng Li
**arXiv:** [arxiv.org/abs/2612.27478](https://arxiv.org/abs/2612.27478)
**Summary:** PixelPrism produces a low-resolution preview and adds high-resolution detail in the same denoising loop, keeping the final image consistent with the preview. The authors report sampling 2.1× faster than DeCo at 1K and 7.3× faster than PRX-Pixel at 4K.

---

### 18. FaithProfile-Bench: Benchmarking Faithfulness in LLM-Generated Natural-Language User Profiles for Recommendation
**Authors:** Xiao Chen, Xiangmeng Wang, Haitao Li, Changyi Ma, Hongzhi Yin, Qing Li
**arXiv:** [arxiv.org/abs/2612.28814](https://arxiv.org/abs/2612.28814)
**Summary:** FaithProfile-Bench uses claim-level evidence to assess whether 1,021 LLM-generated recommendation profiles accurately describe user interests and how those interests change. Existing evaluators struggled particularly with temporal errors, motivating a diagnostic that compares profiles from original and reversed histories.

---

### 19. Understudy: Training-Free IP Protection for Text-to-Image Generation by Reference-Based Early Audit and Escalating Repair
**Authors:** Akio Hayakawa, Masato Ishii, Takashi Shibuya, Yuki Mitsufuji
**arXiv:** [arxiv.org/abs/2612.27258](https://arxiv.org/abs/2612.27258)
**Summary:** Understudy checks early image-generation outputs against reference images of protected characters and regenerates only the outputs it rejects, without retraining the model. On prompts that typically reproduce the protected subject, the authors report detection rates 2.5 to 5.5 times lower than the best baseline while preserving most unrelated content.

---

### 20. WoodCrafter: Functional Design of Wooden Assemblies through Joinery and Physical Reasoning
**Authors:** Yilin Liu, Niladri Shekhar Dutt, Changjian Li, Niloy Mitra
**arXiv:** [arxiv.org/abs/2612.09051](https://arxiv.org/abs/2612.09051)
**Summary:** WoodCrafter pairs a multimodal design agent with fixed joinery and physics checks to generate wooden shelving that withstands specified loads. Its designs passed 86.7% of 150 simulated load scenarios versus 38.0% for a token-matched agent with the same base model and access to a simulator.
