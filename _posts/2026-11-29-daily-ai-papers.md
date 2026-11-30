---
title: "Daily AI Papers — November 29, 2026"
date: 2026-11-29
permalink: /blog/ai-papers/2026/11/daily-ai-papers-11-29/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - embodied-ai
  - agent-learning
  - efficient-models
---

### 1. CARE-3D: Reinforcement Learning for Evidence Grounded Agentic Reasoning in Situated 3D Scenes
**Authors:** Xiaoqian Hu, Ruihong Qiu, Yanran Tang, Sen Wang
**arXiv:** [arxiv.org/abs/2611.29969](https://arxiv.org/abs/2611.29969)
**Summary:** CARE-3D combines supervised fine-tuning and GRPO with counterfactual evidence attribution and coverage sampling to improve adaptive tool use in situated 3D reasoning. Experiments on MSQA and Beacon3D report gains over SFT and outcome-only GRPO, especially in spatial reasoning and consistency between grounding and answers.

---

### 2. SOLVE: Sparse, Ordered Keyposes Make LLM Agents Versatile and Efficient Robot Manipulator
**Authors:** Xiang Li, Hongyu Zhou, Ya-Li Li, Tao Li, Rui Zhang, Junjie Lai, Weihua Zhang, Shengjin Wang
**arXiv:** [arxiv.org/abs/2611.34750](https://arxiv.org/abs/2611.34750)
**Summary:** SOLVE is a training-free robot policy in which a multimodal LLM proposes sparse, ordered end-effector keyposes and a motion planner interpolates the actions. The paper reports 74.5% success on RoboDojo, 84.5% on RoboLab, and 75 successes in 85 real-robot episodes, with substantially lower inference cost than dense-control agent policies.

---

### 3. InitFree-SfM: When Initialization-Free Bundle Adjustment meets Learned Structure-from-Motion
**Authors:** Simon Weber, Mateo de Mayo, Je Hyeong Hong, Carl Olsson, Daniel Cremers, Ronald Clark
**arXiv:** [arxiv.org/abs/2611.31516](https://arxiv.org/abs/2611.31516)
**Summary:** InitFree-SfM combines learned correspondences, metric depth, depth-consistent tracks, and joint refinement to recover camera poses and scene structure without an initial global estimate. It outperforms existing initialization-free bundle-adjustment methods and achieves competitive reconstruction accuracy with established SfM pipelines, including low-overlap image collections.

---

### 4. Who Makes the Decision? Auditing an Agentic LLM Pipeline for Illicit Cryptocurrency Transaction Monitoring
**Authors:** Vaishnavi Chaughule, Yuchen Zhang, Mohammed Ahnaf Tajwar, Sai Akshay Menta, Saanidhya Vats, Vinija Jain, Aman Chadha, Divya Chaudhary
**arXiv:** [arxiv.org/abs/2611.29829](https://arxiv.org/abs/2611.29829)
**Summary:** This audit attributes decisions in an agentic cryptocurrency-monitoring pipeline using actual causation, interventional Shapley credit, and mediation analysis. It finds that a deterministic wallet-score override carries about 94% of flagging credit, while the LLM judge follows injected risk scores and produces unreliable citations, showing that fluent justifications do not identify the true decision-maker.

---

### 5. Pretrained Tabular Features and the Measurement of Financial Proximity
**Authors:** Marcus Gawronsky
**arXiv:** [arxiv.org/abs/2611.31491](https://arxiv.org/abs/2611.31491)
**Summary:** The paper uses frozen representations from four tabular foundation models to measure financial dissimilarity in a spatial asset-pricing model of US equities. Estimated gains over direct disclosure distances become consistently positive when broad SEC filing data are included, suggesting that pretrained features can measure economic structure rather than only support prediction.

---

### 6. Simulator-as-Proxy World Model for Robot Manipulation
**Authors:** Tingting Liao, Mingjia Huo, Hao Li, Zhengzhong Liu, Eric P. Xing, Guangyi Liu
**arXiv:** [arxiv.org/abs/2611.32786](https://arxiv.org/abs/2611.32786)
**Summary:** SimPWM combines an explicit, rule-based robot-and-object simulator with a video model that renders the simulated state into realistic manipulation footage. Counterfactual tests on unseen DROID setups show that robot motion follows the proxy more reliably than object motion, revealing when a plausible video ignores the simulator's actual state.

---

### 7. GOLD-SLAM: Gaussian-splatting Omnidirectional LiDAR-Depth SLAM
**Authors:** Weicong Zhang, Yuan Huang, Yu Zheng, Lin Chenxiao, Yingying Li, Lilong Fan, Liangdong Zhuang, Yufan Chen, Ruiping Liu, Junwei Zheng, Jiaming Zhang
**arXiv:** [arxiv.org/abs/2611.32335](https://arxiv.org/abs/2611.32335)
**Summary:** GOLD-SLAM combines panoramic Gaussian-splatting tracking and mapping with LiDAR depth, visual features outside LiDAR coverage, and depth-aware map extension and pruning. Experiments report improved rendering and geometry over panoramic baselines, while an embedded Jetson Orin NX configuration demonstrates online operation with a reconstruction-quality trade-off.

---

### 8. A Mesh for Every Moment
**Authors:** Roy Or-El, Jeong Joon Park, Ira Kemelmacher-Shlizerman
**arXiv:** [arxiv.org/abs/2611.34939](https://arxiv.org/abs/2611.34939)
**Summary:** MEMO reconstructs complete dynamic scenes from synchronized multi-camera video and extracts a mesh at every frame using a temporal Gaussian motion model. Track-based initialization supports large, fast motion, and evaluations on Blender-Moments and two real-world datasets report leading geometry accuracy with competitive novel-view synthesis and training time.

---

### 9. So Many Ways to Multiply $3\times3$ Matrices: A Large Dataset of Rank-23 Schemes
**Authors:** Andrew Igorevich Perminov
**arXiv:** [arxiv.org/abs/2611.31155](https://arxiv.org/abs/2611.31155)
**Summary:** The paper releases 62,029 pairwise-inequivalent rank-23 schemes for 3×3 matrix multiplication, generated with gradient descent, alternating least squares, and flip-graph search. Each scheme has a distinct rank pattern, substantially expanding the known diversity of schemes at the best-known rank for this matrix format.

---

### 10. Look Back: Reinforcement Learning with Counterfactual World Models
**Authors:** Jinwoo Kim, Toghrul Abbasov, Lucius E. J. Bynum, Aahlad Puli, Stephanie Milani, Hyunwoo Ryu, Seunghoon Hong, Kyunghyun Cho, Rajesh Ranganath
**arXiv:** [arxiv.org/abs/2611.29259](https://arxiv.org/abs/2611.29259)
**Summary:** REINFORCE Look Back uses counterfactual world models to transform observed trajectories under alternative actions while holding environmental randomness fixed. The paper proves conditions for unbiasedness and variance reduction, and shows better policy learning when action-induced changes are easier to model than the full environment.

---

### 11. One Model to Rig Them All: Diverse Skeleton Rigging with UniRig
**Authors:** Jia-Peng Zhang, Cheng-Feng Pu, Meng-Hao Guo, Yan-Pei Cao, Shi-Min Hu
**arXiv:** [arxiv.org/abs/2504.12451](https://arxiv.org/abs/2504.12451)
**Summary:** UniRig uses autoregressive skeleton generation, Skeleton Tree Tokenization, and bone-point cross-attention to automatically predict skeletons and skinning weights for diverse 3D models. The paper introduces the Rig-XL dataset of more than 14,000 rigged models and reports improvements over evaluated academic and commercial rigging methods.

---

### 12. Demonstrating Berkeley Humanoid Lite: An Open-source, Accessible, and Customizable 3D-printed Humanoid Robot
**Authors:** Yufeng Chi, Qiayuan Liao, Junfeng Long, Xiaoyu Huang, Sophia Shao, Borivoje Nikolic, Zhongyu Li, Koushil Sreenath
**arXiv:** [arxiv.org/abs/2504.17249](https://arxiv.org/abs/2504.17249)
**Summary:** Berkeley Humanoid Lite is an open-source humanoid platform built around modular 3D-printed cycloidal actuators and a hardware bill below $5,000 at the reported US market prices. Actuator testing and reinforcement-learning locomotion experiments demonstrate zero-shot simulation-to-hardware transfer, with hardware, embedded code, and training frameworks released for customization.

---

### 13. DFly2: Turbocharging Long-Context Speculative Decoding by Sharing the Target's Sparsity
**Authors:** Hong Liu, Rui Cen, Junhan Shi, Lin Niu, Runzhi Fan, Zhaojing Zhou, Haodi Lei, Jiebin Zhang, Saiyong Yang, Junqiang Zheng, Zhenghai Xue, Guanghua Yu, Jianchen Zhu
**arXiv:** [arxiv.org/abs/2611.34776](https://arxiv.org/abs/2611.34776)
**Summary:** DFly2 shares both a sparse target model's KV cache and its selected attention positions, avoiding a separate drafter cache or scoring pass during speculative decoding. On three sparse language models it accepts more tokens per step than matched-recipe baselines, with the largest gains on long-context and agentic workloads and higher throughput at matched per-user decoding speed.

---

### 14. AliceAI-Foundation-80B-A3B-Base
**Authors:** Nikolay Skachkov, Ekaterina Redina, Maksim Konoplev, Evgenii Uskov, Veronika Zykova, Ivan Tsarikov, Artemii Zakharov, Mariia Godunova, Dmitrii Lunin, Maria Nikiforova, Valerii Levanov, Anton Kalsin, Daniil Panteleev, Alexey Gerasev, Ilia Kopytin, Yermek Kapushev, Egor Liakhov, Irina Lialikova, Tatiana Taekina, Anastasia Volotova, Assol Kubaeva, Kirill Alekseev, Pavel Otlivanchik, Mukhammadfirdavs Kosimov, Vladislav Negodin, Ivan Vinogradov, Anton Andriushchenko, Maksim Nikitin, Daniil Sukhoi, Alexander Mazitov, Maksim Abraham, Philip Zmushko, Maksim Ignatov, Ivan Sapozhkov, Timofey Byzov, Edgar Shmavonian
**arXiv:** [arxiv.org/abs/2611.34529](https://arxiv.org/abs/2611.34529)
**Summary:** AliceAI-Foundation-80B-A3B-Base is an Apache-licensed mixture-of-experts model with 80 billion total and approximately 3 billion active parameters per token, pretrained on 17.5 trillion tokens with subsequent context and agentic training stages. The report describes architecture and training ablations, strong reasoning results among comparable open base models, and two released Russian factual-knowledge benchmarks.

---

### 15. Any-Rate: Half-Bit Multi-Precision LLM Quantization with Coded Bit-Planes
**Authors:** Hoonki Lee, Haechan Shin, Hyuntaek Jung, Yeonu Choi, Sangyeob Kim
**arXiv:** [arxiv.org/abs/2611.34402](https://arxiv.org/abs/2611.34402)
**Summary:** Any-Rate derives 2-8-bit LLM precisions from one checkpoint, including half-bit steps between 2 and 4 bits, using coded bit-planes and shared lookup tables. Across four LLMs it reports leading multi-precision accuracy at 2 and 3 bits, comparable kernel decoding speed, and up to 27% lower energy at equal accuracy in an LPDDR energy model.

---

### 16. LiveVAE: Causal Window Attention Makes Efficient Streaming Video VAE
**Authors:** Jiachen An, Sijie Zhao, Le Li, Hongyu Liu, Zhiyuan Li, Tianyu Yang, Xiaoyu Kong, Xunliang Cai, Yong Zhang, Chi-Man Pun, Xiaoming Wei, Xiaodong Cun
**arXiv:** [arxiv.org/abs/2611.34912](https://arxiv.org/abs/2611.34912)
**Summary:** LiveVAE uses causal window attention for both streaming video encoding and decoding, exploiting local receptive fields while bounding the temporal KV cache. Distillation and joint fine-tuning preserve the original latent space, with reported MiniMax-H3 speedups of 5.2-6.2 times for encoding and 3.0-3.3 times for decoding while improving PSNR.

---

### 17. ZeroHero: Training Small Language Agents from Scratch
**Authors:** Nikita Sorokin, Zoya Volovikova, Alexey Skrynnik, Aleksandr Panov
**arXiv:** [arxiv.org/abs/2611.34635](https://arxiv.org/abs/2611.34635)
**Summary:** ZeroHero trains specialized language agents with fewer than 50 million parameters from successful expert trajectories, then post-trains them with PPO and language-based reasoning alignment. Across Crafter, WebShop, and Alfworld-Dialogue, the agents approach expert performance on WebShop and surpass their demonstration experts on Crafter training rollouts and held-out dialogue tasks.

---

### 18. A Failure-Driven Data Flywheel for Post-Training Vision-Language-Action Models
**Authors:** Yuhao Luo, Zihao Sheng, Zilin Huang, Zhengyang Wan, Boyue Wang, Ruolin Yang, Shuai Wang, Sikai Chen
**arXiv:** [arxiv.org/abs/2611.34698](https://arxiv.org/abs/2611.34698)
**Summary:** This failure-driven VLA post-training pipeline reconstructs scenes, synthesizes missing task conditions, and repeatedly directs additional data generation toward persistent failures. Driving experiments improve occluded-pedestrian and stop-sign behavior in simulation and show a small real-vehicle improvement, while explicitly identifying remaining limits in post-emergence braking.

---

### 19. Strong Starts, Simple Recipes: Unified Multi-Teacher On-Policy Distillation from Multimodal Specialists
**Authors:** Wenzheng Chang, Taiqiang Wu, Yuqi Xu, Yongfu Zhu, Zelin Peng, Ji Zhao, Shuai Dong, Wenpu Liu, Caoyuan Ma, Xuehui Wang, Ziyue Wang, Weichu Xie, Haiyuan Wan, Ngai Wong, Tong He, Wenqi Shao, Jiaqi Wang
**arXiv:** [arxiv.org/abs/2611.34397](https://arxiv.org/abs/2611.34397)
**Summary:** Uni-MOPD initializes a unified multimodal student with a uniform merge of same-base specialists, then applies short on-policy distillation with uniform domain sampling and full-vocabulary reverse KL. Across five domains and 19 benchmarks, the study finds that the starting checkpoint matters more than elaborate training choices and reports higher scores than Open-MOPD at the same budget with faster training than its released implementation.

---

### 20. vSFT: Learning to Verbally Tune Agents at Test Time
**Authors:** Qishuai Wen, Rui Chen, Haiwen Li, Zhiyuan Huang, Qiwen Gu, Bingjie Gao, Geng Li, Jing Tang, Xiangxiang Chu, Chun-Guang Li
**arXiv:** [arxiv.org/abs/2611.34440](https://arxiv.org/abs/2611.34440)
**Summary:** vSFT connects verbal feedback on failed agent trajectories to a hypernetwork that produces low-rank weight updates at test time. Experiments with Qwen3-4B report higher success than GRPO and Reflexion on ALFWorld and WebShop, suggesting that learned parameter adaptation can complement in-context feedback.
