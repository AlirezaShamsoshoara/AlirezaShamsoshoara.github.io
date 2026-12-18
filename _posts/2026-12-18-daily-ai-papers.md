---
title: "Daily AI Papers — December 18, 2026"
date: 2026-12-18
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-18/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - embodied-ai
  - world-models
  - agent-evaluation
---

### 1. AASIST4: A Large-Scale Study of Speech Deepfake Detection across Foundation Models, Data and Benchmarks
**Authors:** Kirill Borodin, Maxim Maslov, Vasilii Kudryavtsev, German Berezin, Ksenia Lysikova, Nikita Vasiliev, Ivan Viakhirev, Grach Mkrtchian
**arXiv:** [arxiv.org/abs/2612.23279](https://arxiv.org/abs/2612.23279)
**Summary:** AASIST4 was trained on 26,000 hours of multilingual audio to detect speech deepfakes from unfamiliar sources. Across 15 public benchmarks, the authors report a pooled equal error rate of 4.05%, compared with 16.3% for the best released detector evaluated on all 15.

---

### 2. ESPA: An Efficient and Secure Personal Assistant Powered by Trillion-Parameter Models on Consumer Devices
**Authors:** Zhixuan Liu, Ziyue Xu, Yixing Zhang, Zhuoyu Wu, Yufan Deng, Ruiyang Si, Kewei Zhang, Zhen Dong, Yuqi Su, Daquan Zhou
**arXiv:** [arxiv.org/abs/2612.29160](https://arxiv.org/abs/2612.29160)
**Summary:** ESPA runs a personal assistant locally by distributing model weights across the device's memory hierarchy and reusing cached context. The authors report running a 1.6 trillion-parameter model on a laptop with a 24 GB GPU and a 748 billion-parameter model on a phone with 12 GB of memory.

---

### 3. WorldAtlas: A Unified Large-Scale Benchmark for World Generation toward World Intelligence
**Authors:** Juanxi Tian, Jiadong Hou, Xin Lin, Baiang Li, Boxue Yang, Hanqing Wang, Zhenhao Zhang, Haitian Zheng, Zhifei Zhang, Truong Nguyen, Jianfei Yang, Yeying Jin, Ming-Hsuan Yang, Felix Heide, Wei Xiong, Enze Xie, Wanhua Li
**arXiv:** [arxiv.org/abs/2612.29238](https://arxiv.org/abs/2612.29238)
**Summary:** WorldAtlas compares different types of world generators on consistency, physical plausibility, and control using 5,000 shared scene specifications. The authors find that visually convincing outputs can still respond poorly to control inputs, with strict action accuracy declining from 30 to 60 seconds in 18 of the 19 models tested at both durations.

---

### 4. ARC-AGI-3D: Benchmarking Task Execution from Abstract Goals in Simulated 3D Environments
**Authors:** Haoyuan Chen, Shuo Liang, Hexin Wang, Yixing Ma, Zhongjie Lao, Hongzhan Lin, Enqiao Lu, Guangyang Wu, Zeyu Liang, Meng Luo, Jinchang Zhang, Yanlin Li, Jixian Liu, Run Liu, Bolong Feng, Yi Zhang, Chongbin Yu, Wangbo Zhao, Lei Wang, Jun Cheng, Pengfei Zhou
**arXiv:** [arxiv.org/abs/2612.28817](https://arxiv.org/abs/2612.28817)
**Summary:** ARC-AGI-3D tests how well agents turn standard or abstract instructions into actions across 48 physics-based tasks. On the high-level control track, the best agent solved 45.8% of task variants, compared with 88.1% for humans.

---

### 5. COOK-E: Beyond Solo Tasks, Towards Human-Robot Collaboration in Long-Horizon Kitchen Tasks
**Authors:** Jin Hyeon Kim, Seonghu Jeon, Hyunkoo Lee, Tongmin Kim, Junsu Kim, MinSeo Kim, Jiwon Kang, Junhyeok Choi, Suhwan Choi, Jaeyoon Jung, Woojin Cheong, Jaeeun Lee, Kyochul Jang, Jisang Han, Hyeongmin Lee, Yuke Zhu, Danfei Xu, Jiajun Wu, Marc Pollefeys, Sunghwan Hong, Youngjae Yu, Seungryong Kim, Yunsung Lee
**arXiv:** [arxiv.org/abs/2612.27404](https://arxiv.org/abs/2612.27404)
**Summary:** COOK-E evaluates human–robot collaboration on five long-horizon kitchen tasks involving shared resources, timing, and precise manipulation. Human–robot teams did worse on average than people working alone in both simulated and real settings, with planning errors, imprecise actions, and latency compounding one another.

---

### 6. Recurva: Explicit Recursive Self-Improvement via Nested Loops
**Authors:** Yilong Xu, Zilin Wang, Hangyu Ran, Shuangjie Fan, Zhuang Yu, Minrui Xu, Jiaqi Yuan, Haochen Tan, Zhong-Zhi Li, Chang Shu, Zihao Zhou, Xiao Liang, Shiyu Ni, Jingzhe Zhu, Shijie Zhang, Qingqing Sun, Yinhong Liu, Zhijiang Guo
**arXiv:** [arxiv.org/abs/2612.29132](https://arxiv.org/abs/2612.29132)
**Summary:** Recurva is infrastructure for evaluating whether systems improve not just their performance but also the process that produces improvements. The authors report gains on one benchmark but no significant gain on another, and find that updates based on visible feedback did not generalize to held-out tasks.

---

### 7. PEAR-Go: Learning to Use Robots Efficiently
**Authors:** Zigeng Chen, Zhenxiong Tan, Ruonan Yu, Xinchao Wang
**arXiv:** [arxiv.org/abs/2612.29072](https://arxiv.org/abs/2612.29072)
**Summary:** PEAR-Go trains robot-use agents on short, verifiable subtasks and reduces needless reasoning and context at inference time. On LIBERO, the authors report more than 80% lower training cost and 78% lower inference token cost while success rises from 73.4% to 76.5%.

---

### 8. Agentic Behavioral Perception with SubtleLens: Evolving Harnesses for Nonverbal Shifts in Dyadic Interaction
**Authors:** Junjie Chen, Yanbin Hao, Pengyu Liu, Meng Wang
**arXiv:** [arxiv.org/abs/2612.29005](https://arxiv.org/abs/2612.29005)
**Summary:** SubtleLens tests whether agents can find and interpret brief nonverbal changes in videos of two-person conversations. Learned observation guidelines and tools improved detection and attribution across held-out model families, although finding a broad range of shifts and prioritizing them under a tight budget remained difficult.

---

### 9. AutoCV-Bench: Can Frontier Models Autonomously Solve Computer Vision Problems?
**Authors:** Hanoona Rasheed, Mohammed Irfan Kurpath, Mohamed Atef Abouelhadid, Ankan Deria, Diaa Addeen Abuhani, Mazen Hany, Jaseel Muhammad, Fadillah Adamsyah Maani, Md Haider Zama, Bin Ren, Mubarak Shah, Ming-Hsuan Yang, Hisham Cholakkal, Fahad Shahbaz Khan, Salman Khan
**arXiv:** [arxiv.org/abs/2612.29408](https://arxiv.org/abs/2612.29408)
**Summary:** AutoCV-Bench asks frontier models to build computer-vision systems for 46 applied problems, either independently or by advising a fixed coding agent. The models exceeded the coding-agent baseline and matched human reference systems on average, but rankings changed with the agent's role.

---

### 10. RoboForcing: Streaming Action-Conditioned World Models across Embodiments
**Authors:** Runjia Qian, Yunhan Zhou, Fan Wu, Jiaxing Li, Fan Xie, Zile Wang, Guanjie Chen, Kai Zou, Yaokun Li, Zidong Wang, Jihai Zhang, Yunyi Li, Xingyu Lai, Bolun Wang, Zexiang Liu, Yuzhong Wu, Fei Kang, Mengyin An, Hua Xue, Boyi Jiang, Yaohui Wang, Yang Liu, Yangguang Li
**arXiv:** [arxiv.org/abs/2612.28590](https://arxiv.org/abs/2612.28590)
**Summary:** RoboForcing learns to generate streaming video conditioned on actions by training jointly on human and robot interactions. On 99 held-out cases, its four-step generator achieved a median PSNR improvement of 0.45 dB over its 40-step teacher.

---

### 11. Can Text-LLMs Directly Read and Write Audio? A Cross-Domain Auditory Check-up for Frontier Models
**Authors:** Changhao Pan, Xueyi Pu, Yifu Chen, Ruiqi Li, Yu Zhang, Tianxiang Li, Chun Wang, Shengpeng Ji, Zhuan Zhou, Ke Lei, Zhou Zhao
**arXiv:** [arxiv.org/abs/2612.22854](https://arxiv.org/abs/2612.22854)
**Summary:** AudioGram tests whether text-only language models can read spectrograms and write programs that synthesize audio, using 618 cases spanning speech, music, and general sounds. Most models did better at speech synthesis than transcription, while the reverse pattern appeared in music.

---

### 12. SceneCompiler: Build Less, See Better for Token-Efficient Spatial Reasoning over Videos
**Authors:** Yiming Zhang, Yixiang Hu, Peijun Dong, Shaofeng Zhang, Yuan Liu, Hongjie Zhang, Xue Yang, Zhihang Zhong
**arXiv:** [arxiv.org/abs/2612.26210](https://arxiv.org/abs/2612.26210)
**Summary:** SceneCompiler selects a few relevant video frames and builds a simplified 3D scene so a vision-language model can inspect the spatial relationships the question asks about. Across three model families and two benchmarks, it improved accuracy over direct video question answering at roughly one-third of the end-to-end inference cost.

---

### 13. ActAlign: Action-Aware Representation Alignment for Generalizable Vision-Language-Action Models
**Authors:** Yiyuan Yang, Guodong Long, Xiangpeng Yang, Dikai Liu, Qinghua Lu, Jing Jiang
**arXiv:** [arxiv.org/abs/2612.21677](https://arxiv.org/abs/2612.21677)
**Summary:** ActAlign uses action embeddings to teach a vision-language model representations that capture information useful for robot control, without requiring extra annotations. The authors report better performance and generalization in simulation and on real robots, including under changes in starting states and camera views.

---

### 14. DirectAct: Action Experts Can Just Predict the Action Chunk without Denoising
**Authors:** Yuanhao Guo, Junhao Tan, Hejun Zhang, Boxuan Dong, Bin Xiao, Junyi Hu, Zhenxiong Tan, Weihao Yu
**arXiv:** [arxiv.org/abs/2612.29037](https://arxiv.org/abs/2612.29037)
**Summary:** DirectAct predicts a sequence of robot actions in one forward pass rather than through iterative denoising. The authors report a 1.19× to 1.98× speedup for the full policy relative to ten-step flow matching, with similar success rates on four real-world Franka tasks in the Fast-WAM setting.

---

### 15. Codar-Bio-Bench: Evaluating Autonomous Agents on Open-Ended Bioinformatics Studies with Evidence-Grounded Multimodal Scoring
**Authors:** Zhangchi Feng, Yangyifei Luo, Zhuoxiao Yang, Yuen Zeng, Wenhao Fang, Peilin Li, Junye Zhang, Tao Zhou, Chenyang Wang, Chenhui Zhu, Yilin Zhang, Tianyang Gao, Diandian Xin, Yuanyuan Wang, Shenghao Wan, Fanhao Mu, Xingyu Shi, Harry Jiang, Zhixin Cai, Stella Lin, Shichao Wang, Jie Cao, Ray Zhang, Gaowei Fan, Shiqi Gao, Yanling Liao, Yaowei Zheng, Yifan Fu, Yuanlong Yan, Bingmiao Gao, Richong Zhang, Jianxin Li
**arXiv:** [arxiv.org/abs/2612.25928](https://arxiv.org/abs/2612.25928)
**Summary:** Codar-Bio-Bench evaluates autonomous analysis on 20 studies using public bioinformatics datasets, checking whether reports and figures are supported by reproducible analyses. The study finds that high aggregate scores can hide missing validation, and that reproducibility and figure legibility remain common weaknesses.

---

### 16. UE-Edit: Engine-Rendered High-Consistency Pairs for Instruction-Based Video Editing
**Authors:** Yangyi Cao, Yuanhang Li, Lan Chen, Yiren Song, Qi Mao
**arXiv:** [arxiv.org/abs/2612.21694](https://arxiv.org/abs/2612.21694)
**Summary:** UE-Edit uses Unreal Engine to generate paired training videos in which only the attributes targeted by an editing instruction change. It produced 410,445 source–instruction–target triplets across 42 edit types, and the authors report that models trained with their adaptation method generalize to real videos.

---

### 17. StereoGraft: Training-Free Text-To-Stereo Video Generation Via Stereo Branching
**Authors:** Israel Ben David, Noam Issachar, Matan Levy, Dani Lischinski
**arXiv:** [arxiv.org/abs/2612.29130](https://arxiv.org/abs/2612.29130)
**Summary:** StereoGraft branches a second view from a frozen video generator's sampling trajectory using estimated depth, producing stereo video without model retraining. Compared with the closest training-free baseline in the study, it cut cross-view inconsistency by 18–22% on real-video conversion and generated stereo video from text in less than half the time.

---

### 18. Pelican-Sim 2.0: A Unified World Model Simulator for Open-World Embodied Interaction
**Authors:** Shilong Zou, Qinghua Xing, Guoze Sun, Shilin Zhang, Zeyuan Ding, Yi Zhang, Yuhang Huang, Lingfeng Tan, Junwei Liao, Zebin Huang, Wei Li, Ke Cheng, Han Dong, Yijie Tang, Yong Dai, Jian Tang, Xiaozhu Ju
**arXiv:** [arxiv.org/abs/2612.28983](https://arxiv.org/abs/2612.28983)
**Summary:** Pelican-Sim 2.0 predicts the visual effects of actions across navigation, driving, and robotic manipulation, retrieving past views to help keep scenes consistent. The authors report leading the compared models on selected metrics in WorldOracle, WorldSimProbe, and HTEWorld.

---

### 19. ARISE: Rehearsing Robot Actions with a Self-Evolving Stage-Structured Skill Tree
**Authors:** Mu Huang, Yubin Hu, Liangjun Xing, Kerui Ren, Tao Lu, Bo Dai, Yinghao Xu
**arXiv:** [arxiv.org/abs/2612.24235](https://arxiv.org/abs/2612.24235)
**Summary:** ARISE asks a vision-language model to inspect and, if needed, revise proposed robot trajectories before they are executed. After three rounds of refinement, the authors report a 17.4 percentage-point improvement on RoboTwin 2.0 Hard for the frozen policy they evaluated.

---

### 20. Correlation Is Not Agreement: Rethinking World Models as Robot Policy Evaluators
**Authors:** Qin Zhao, Haobo Li, Yanhong Zeng, Xinyang Wang, Zeyu Lou, Yujun Shen, Bo Dai
**arXiv:** [arxiv.org/abs/2612.26425](https://arxiv.org/abs/2612.26425)
**Summary:** TwinTrial compares imagined and real outcomes on paired trials to test whether video world models can reliably evaluate robot policies. One model ranked all policies in the correct order while misclassifying 46% of individual trials, showing that correct aggregate rankings can conceal unreliable verdicts.
