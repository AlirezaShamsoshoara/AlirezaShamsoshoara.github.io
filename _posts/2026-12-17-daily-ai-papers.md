---
title: "Daily AI Papers — December 17, 2026"
date: 2026-12-17
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-17/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - embodied-ai
  - multimodal-video
  - agent-evaluation
---

### 1. Embodied-SafeWorld: A Comprehensive Benchmark for Human-Centric Safety in Embodied AI
**Authors:** Chaozhuo Li, Xin Yao, Yuhui Wang, Zihao Xiao, Zelong Yu, You Wu, Yuanbo Zhao, Chenxi Li, Litian Zhang, Yiming Hei, Lin Shi, Zhiwei Yu, Tian Tian, Huanran Wang, Zheng Liu, Qiwei Ye, Zhongyuan Wang
**arXiv:** [arxiv.org/abs/2612.21936](https://arxiv.org/abs/2612.21936)
**Summary:** Embodied-SafeWorld evaluates whether robotic behavior is safe for people, not just whether it respects the robot’s physical constraints. Its behavior-generation and simulated-execution benchmarks contain 21,600 paired tasks, and the authors report safety gaps across four model families.

---

### 2. What Matters Right Now? Unpacking Attention Misalignment in Multi-Turn Human-AI Interaction
**Authors:** Yang Liu, Bo Wang, Enxi Wang, Luozhijie Jin, Yuqian Yao, Yikai Zhang, Xiaojie Li, Jianhan Liao, Yuchen Ni, Fengye Yuan, Xinchi Chen, Yining Zheng, Xipeng Qiu
**arXiv:** [arxiv.org/abs/2612.11568](https://arxiv.org/abs/2612.11568)
**Summary:** A benchmark of 40,375 real dialogue turns measures whether assistants can predict what users will focus on next. Putting the relevant information first improved task completion in controlled experiments, but no tested model predicted the right focus more than 46% of the time when it fell mid-response.

---

### 3. Beyond Trial and Error: A Paradigm Shift toward Reliable Omni-Modal Video Generation
**Authors:** Lionel Deng, Muyuan Lin, Jason Chen, Muyao Chen, Xiran Chen, Yinuo Chen, Jingyi Chi, Xinyue Deng, Yuanshu Hu, Henry Huang, Yuchen Jia, Zeyu Jiang, Power Law, Nan Li, Wenxi Li, Xiaoyu Li, Jack Lin, Chengyu Liu, Ethan Liu, Jingyi Liu, Xiaoran Liu, Yiran Liu, Yuanxi Luo, Jensen Ma, Zhixia Pan, Zimo Qu, Yuchen Ren, Limpid Si, Jasper Tian, Ruoxi Tian, Chenyu Wang, Xuanchen Wang, Yiran Wang, Chenxi Xu, Zimo Xu, Yiran Ye, Kevin Zhang, Ryan Zhang, Zixuan Zhang, Jingran Zhou, Snow Yuri, Daquan Zhou, Changhu Wang
**arXiv:** [arxiv.org/abs/2612.25958](https://arxiv.org/abs/2612.25958)
**Summary:** PixVerse-Omni uses one multimodal backbone for video generation and editing and supports clips up to 90 seconds at 2K resolution. The authors report that sparse attention and an optimized inference stack cut serving compute cost by about 60% versus their full-precision baseline.

---

### 4. Harmonizing Past and Present: Streaming Video Understanding via Complementary On-Policy Self-Distillation
**Authors:** Junwei Chen, Jinrui Zhang, Zhiyuan Qi, Lei Zhang
**arXiv:** [arxiv.org/abs/2612.26075](https://arxiv.org/abs/2612.26075)
**Summary:** StreamDuo distills two teachers into one streaming video model: one uses captions to recall older events, and the other uses recent frames to understand what is happening now. The authors report gains over recent-frame baselines and streaming memory models on OVO-Bench and StreamingBench.

---

### 5. Pull-Push Vector Quantization: Learning Every Code without Auxiliary Losses
**Authors:** Joowon Kim, Jung Hyun Lee, Joonsuk Park, Eunho Yang, Jeonghoon Kim
**arXiv:** [arxiv.org/abs/2612.21769](https://arxiv.org/abs/2612.21769)
**Summary:** Pull-Push Vector Quantization lets the reconstruction loss update every code, removing the need for separate codebook and commitment losses. The authors report better ImageNet reconstruction and lower generation FID, including an 18–30% reduction versus IBQ when trained jointly with GEAR.

---

### 6. AuraWorld: An Agent Harness for Self-Evolving Code to World
**Authors:** Yaqi Zhao, Zeyue Tian, Lin Wang, Mingzhe Zheng, Mengtian Li, Weijia Chen, Ziyu Wan, Qifeng Chen, Hongyu Liu
**arXiv:** [arxiv.org/abs/2612.26709](https://arxiv.org/abs/2612.26709)
**Summary:** AuraWorld starts from a reference image and builds a world as executable code, then trains a lightweight adapter for its video renderer. Coding agents use successive rounds of rendered examples to improve the adapter’s training data, and the authors report better control and consistency than competing world models.

---

### 7. Cosmos-Latent-Policy: Video Foundation Model is Action Policy Learner in Latent Space
**Authors:** Ziyu Shan, Xiao Ma, Gaoyuan Wu, Dikai Liu, Yatian Pang, Lu Shi, Daquan Zhou, Ruihua Zhang, Duomin Wang, Ming-Yu Liu, Ziwei Wang
**arXiv:** [arxiv.org/abs/2612.23913](https://arxiv.org/abs/2612.23913)
**Summary:** Cosmos-Latent-Policy trains a robot action model to read motion information from a video foundation model’s internal states without rendering future frames at inference. The authors report comparable or better benchmark results than larger world-action models and up to fivefold lower action-chunk latency than their base model.

---

### 8. BOXBOX: Recursive Harness Self-Improvement for Long-Running Performance Optimization
**Authors:** Yuhao Tan, Hanyun Jiang, Fangkai Yang, Yuan Yao, Taolue Chen, Bo Qiao, Yu Kang, Lu Wang, Pu Zhao, Xiaoxing Ma, Qingwei Lin, Saravan Rajmohan, Qi Zhang
**arXiv:** [arxiv.org/abs/2611.09218](https://arxiv.org/abs/2611.09218)
**Summary:** BOXBOX lets a coding agent revise and reload its own harness during a long-running software performance task without losing execution context. On PerfRace it achieved a 1.70× speedup after four hours, versus 1.54× for the strongest baseline under the same budget.

---

### 9. VideoFoundry: A Self-Evolving Agentic Data Engine for Scalable Video Collection and Annotation
**Authors:** Seohyun Lee, Dohwan Ko, Jihwan Park, Jinyoung Park, Sihyeon Kim, Joonmyung Choi, Jaewon Chu, Heera Kim, Noo-ri Kim, Minho Kim, Hyunwoo J. Kim
**arXiv:** [arxiv.org/abs/2612.26190](https://arxiv.org/abs/2612.26190)
**Summary:** VideoFoundry collects task-relevant videos and uses feedback to refine both retrieval queries and annotation rules. Across six benchmarks and two video-language models, the resulting data improved performance compared with pipelines that used fixed annotation policies or pre-collected videos.

---

### 10. What Should a Planner Tell an Action Model? An Empirical Study of Context Conditioning in Vision-Language-Action Models
**Authors:** Shuai Liu, Jiawei Gu, Li Siyao, Lingdong Kong, Jingkang Yang, Ziwei Liu
**arXiv:** [arxiv.org/abs/2612.23105](https://arxiv.org/abs/2612.23105)
**Summary:** This study tests which textual cues help six families of vision-language-action models execute a planner’s instructions. The authors find that information the policy cannot observe helps when it is provided during training, whereas longer rewrites and visible details offer no consistent gain.

---

### 11. Toy Challenge: How Well Have Visual Agents Mastered Basic Action Abilities?
**Authors:** Tongxu Luo, Jiaxi Bi, Zilong Huang, Yuxuan Cheng, Chenglong Shi, Yuxin Chen, Yi Zhang, Minghao Wu, Ziang Ye, Tianjie Ju, Aiden Lin, Guo Zhu, Chenming Xu, Hejia Zhang, Shengnan Chen, Yibo Zhang, Shuyi Zhang, Hao Qin, Fan Bu, Longtai Xie, Xiaotong Zhang, Fei Xiong, Benyou Wang, Zhengyang Tang, Xierui Song
**arXiv:** [arxiv.org/abs/2612.26079](https://arxiv.org/abs/2612.26079)
**Summary:** Toy Challenge uses 107 interactive tasks inspired by children’s toys to separate recognizing visible cues from discovering hidden properties and rules. Six of ten models scored below 15% on rule induction, and test-time reasoning helped much more with using visible information than with acquiring it.

---

### 12. Follow the BEEP: Belief over Entities for Embodied Spatial Perception
**Authors:** Daniel Wang, Lan Wang, Yu-Jhe Li, Ayush Jain, Phillip Lee, Ruxiao Duan, Patrick Rim, Jui-Hsin Lai, Leonidas Guibas, Alex Wong, Ming-Hsuan Yang
**arXiv:** [arxiv.org/abs/2612.14252](https://arxiv.org/abs/2612.14252)
**Summary:** BEEP estimates probability distributions over 3D attributes such as object position, size, and orientation from RGB images, including for entities that are not fully visible. A frozen vision-language agent uses this uncertainty to decide where to look next, and the authors report leading results on 12 of 13 benchmarks.

---

### 13. Apriel Agent Preview: Efficient Post-Training for Enterprise Agents
**Authors:** Shruthan Radhakrishna, Esakkivel Esakkiraja, Masoud Hashemi, Khalil Slimi, Akintunde Oladipo, Pulkit Pattnaik, Kelechi Ogueji, Jagath Sai Narayana Kakaraparty, Shashank Maiya, Saloni Mittal, Avi Bhattacharya, Dhruv Jhamb, Sagar Davasam, Aman Tiwari, Akshay Kalkunte, Jash Shah, Tara Bogavelli, Hoang Nguyen, Nishanth Madhusudhan, Vishal Juneja, Anusha Nadigepu, Graciella Hu, Sai Rajeswar Mudumba, Nitin Aggarwal, Sridhar Krishna Nemala, Srinivas Sunkara
**arXiv:** [arxiv.org/abs/2612.25636](https://arxiv.org/abs/2612.25636)
**Summary:** Apriel Agent Preview post-trains an open-weight Gemma model on verifiable enterprise tasks of increasing difficulty, then combines specialist improvements through distillation and merging. The authors report gains in workflows spanning multiple applications, technical support, and spreadsheet analysis on a budget of about 12,500 GPU-hours.

---

### 14. AS1Bench: Evaluating System-One Decisions Across the Agent Lifecycle
**Authors:** Zifei Shan, Yao Zhou, Haolin Yan, Dahai Peng, Lifan Zhao, Jizhan Fang, Qian Chen
**arXiv:** [arxiv.org/abs/2612.22634](https://arxiv.org/abs/2612.22634)
**Summary:** AS1Bench measures the small decisions agents make during execution, with 15,696 items covering 80 tasks such as selecting skills and verifying completed work. Seventeen of 18 evaluated models performed worse on items native to agent workflows than on adapted items, with long-trajectory completion checks especially difficult.

---

### 15. Lorikeet: A Unified Multimodal Model for Panoramic Photography, Perception, and Editing
**Authors:** Junsong Zhang, Ziyang Wang, Zhijie Shen, Yinxi He, Chunyu Lin, Lang Nie, Rongxin Xu, Tao Hu, Huaida Liu, Kang Liao
**arXiv:** [arxiv.org/abs/2612.26249](https://arxiv.org/abs/2612.26249)
**Summary:** Lorikeet handles 13 panoramic photography, perception, and editing tasks with one model that accepts either unstitched dual-fisheye views or stitched panoramas. The authors report competitive results against specialist models without task-specific output heads or adapters.

---

### 16. DeFormer: Latent-Based Music Source Separation Beyond Four Stems
**Authors:** Or Tal, Yossi Adi
**arXiv:** [arxiv.org/abs/2612.27220](https://arxiv.org/abs/2612.27220)
**Summary:** DeFormer separates a stereo recording into 12 instrument groups instead of the usual four stems. The model improved mean separation cSDR by 1.06 dB over the strongest retrained baseline and also performed better in an expert listening study.

---

### 17. Causal Parallel Decoding Distillation for Few-Step Autoregressive Video Generation
**Authors:** Chao Liu, Ying Shen, Shaowei Liu, Julius Berner, Amirmojtaba Sabour, Liyuan Zhu, Alex Trevithick, Rafał Karp, Enting Liu, Shalini De Mello, Ismini Lourentzou, Arash Vahdat
**arXiv:** [arxiv.org/abs/2612.27215](https://arxiv.org/abs/2612.27215)
**Summary:** Causal Parallel Decoding Distillation trains a few-step video generator in one stage using both chunk-level causal guidance and a bidirectional teacher. A learned cache compressor and selector keep attention costs bounded while preserving useful details from earlier frames in long streams.

---

### 18. Grounding Dexterous World Action Models in Physical Representations
**Authors:** Chaojian Shi, Xulan Qiu, Hangxu Liu, Kaipeng Fang, Xuekun Jiang, Jinghao Yan, Jiafei Cao, Zhaoyang Lyu, Jiarong Xu, Yunsong Zhou
**arXiv:** [arxiv.org/abs/2612.24998](https://arxiv.org/abs/2612.24998)
**Summary:** Sage-DexMan makes the link between video and robot commands explicit by predicting 3D hand–object motion and the hand’s kinematic structure. The authors report average task success gains over the strongest baseline of 5.6 percentage points in simulation and 16.7 points on real hardware.

---

### 19. Mathes: Multi-Agent Tool Harness Framework with Evolving Strategies for Agentic Single-view 3D Reconstruction
**Authors:** Cheng Wan, Yongsen Mao, Zhiyang Dou, Haiping Wang, Yiheng Zhang, Guanghui Ma, Minhua Xu, Yuanzhi Gan, Yuan Liu, Wenping Wang
**arXiv:** [arxiv.org/abs/2612.10899](https://arxiv.org/abs/2612.10899)
**Summary:** Mathes delegates single-image 3D reconstruction subtasks to agents that assemble specialist tools and return 3D evidence to a main coding agent. An advisor turns past reconstruction failures and repairs into reusable guidance, and the authors report gains across several metrics on Mathes-Bench.

---

### 20. No More Engine Support Required: Turning Any PyTorch Model into Fast LLM Inference
**Authors:** Ting Sun, Yixuan Qiu, Yanru Li, Quzhe Huang, Miaolei Zhang, Guangrong He, Xupeng Miao, ChonLam Lao
**arXiv:** [arxiv.org/abs/2612.18018](https://arxiv.org/abs/2612.18018)
**Summary:** InferGen turns a model’s PyTorch forward pass into incremental inference code without changing the original model implementation. Across nine models it compiled in under 30 seconds, and on models already supported by vLLM it matched native throughput on geometric average.
