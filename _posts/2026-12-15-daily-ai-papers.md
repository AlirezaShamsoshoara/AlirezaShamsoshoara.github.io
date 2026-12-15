---
title: "Daily AI Papers — December 15, 2026"
date: 2026-12-15
permalink: /blog/ai-papers/2026/12/daily-ai-papers-12-15/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - agent-learning
  - robot-learning
  - world-models
---

### 1. OpenPhysics-Bench: Measuring Autonomous AI Research at the Frontier of Physics
**Authors:** Yixiong Chen, Yue Ma, Shujia Liang, Bo Liu, Yichen Feng, Xinyi Bai, Yitong Li, Xinyang Han, Yuetai Li, Cara Li, Yiyou Sun, Sunan Xiang, Weichen Zhang, Zhuofeng Li, Bartłomiej Czech, Xiaoyan Fan, Huanhai Zhou, Uday Singh, Huta Banjade, Somnath Das, Kenneth Shum, Yunlin Peng, Kangkai Liang, Jionghao Wang, Kaouther Tlili, Liangchen Yan, Chenzhuo Xue, Yixian Chen, Hodjat Mariji, Yufeng Wang, Yuan He, Xiao Huang, Ke Lin, Ru Wang, Jinduo Zhang, Morteza Ahmadi, Lakhan Bainsla, Shizai Chu, Sergei Dyda, Paul Escapil-Inchauspé, Chao Han, Kangqiao Liu, Nisha Sheoran, Khuram Walayat, Chongyuan Xu, Saiyang Zhang, Chengqi Zhang, Zehong Zhao, Min Chen, Xiao Cui, Chan Li, Xinge Liu, Zheng Miao, Shang Wang, Fu Xu, Lida Xu, Zhongyi Yang, Allen Zang, Minhan Gao, Fubin Yan, Ruxuan Dong, Jingxu Xie, Liheng Lai, Anthony Qin, Yifan Wang, Ted Rothschild, Anwesha Mishra, Rudra Bharat, Muktahal Birring, Robert S. MacKay, Radha Poovendran, Péter Kránitz, Alan Yuille
**arXiv:** [arxiv.org/abs/2612.18501](https://arxiv.org/abs/2612.18501)
**Summary:** OpenPhysics-Bench uses programmatic verifiers to measure progress on 50 research tasks across seven physics subfields, including 41 open problems. Across 1,200 runs, the authors report that agents exceeded established research reference results on 30 of the 41 open problems.

---

### 2. ArcheOne-3D: Grounding Any 3D Object in the Wild
**Authors:** Dingkang Liang, Sifan Tu, Yilin Zhao, Luofei Tan, Xin Zhou, Xianjin Wu, Yiran Guan, Xiang Bai
**arXiv:** [arxiv.org/abs/2612.19038](https://arxiv.org/abs/2612.19038)
**Summary:** ArcheOne-3D takes an image and a natural-language instruction and predicts 3D bounding boxes for the referenced objects, optionally using depth input. The authors report gains over specialist models on grounding benchmarks and improved RoboTwin 2.0 performance when using it in a robot policy.

---

### 3. AuxGeoWAM: Auxiliary Geometry Denoising for World Action Models
**Authors:** ZhiYuan Feng, Zhenhua Liu, Yu Deng, Jianfeng Xiang, Sicheng Xu, Qixiu Li, Sen Ye, Chengbo Yuan, Zelong Lv, Lin Luo, Jiaolong Yang, Baining Guo
**arXiv:** [arxiv.org/abs/2612.21728](https://arxiv.org/abs/2612.21728)
**Summary:** AuxGeoWAM adds an auxiliary 3D geometry prediction branch during training and removes it at inference without changing the policy's inputs. Across four real-world pick-and-place tasks, the authors report 75% success, 22.5 percentage points above the strongest evaluated baseline.

---

### 4. OpenOCRv2 Technical Report: Towards the 2.0 Era of Open-Source General OCR Systems
**Authors:** Xingsong Ye, Yongkun Du, Yuchen Su, Yanglin Huang, Zhixian Li, Cong Xu, Leyu Zhou, Conghan Yue, Zuxuan Wu, Yu-Gang Jiang, Zhineng Chen
**arXiv:** [arxiv.org/abs/2612.19433](https://arxiv.org/abs/2612.19433)
**Summary:** OpenOCRv2 pairs an automated annotation pipeline with compact text detection and recognition models for general OCR. Its autoregressive pipeline placed in the top three on 29 of 35 tasks in the authors' dedicated OCR comparison, with fewer than 50 million parameters per pipeline.

---

### 5. CAMEL Framework: A Comprehensive Framework for Scaling Agent Systems and Applications
**Authors:** CAMEL-AI. org, Guohao Li, Wendong Fan, Ziyi Yang, Aznaur Aliev, Ahmed Awelkair, Canyu Chen, Hongyi Chen, Junting Chen, Linyao Chen, Zikang Chen, Ziqi Chen, Lixue Cheng, Zifeng Ding, Yiqun Duan, Peilin Feng, Hejia Geng, Hasan Abed Al Kader Hammoud, Rui Han, Hesam Sheikh Hassani, Yuan He, Bonian Hu, Xianglong Hu, Shengsong Huang, Hani Itani, Xiaotian Jin, Neil Johnson, Shiyang Lai, Wenxuan Li, Yue Li, Yihan Lin, Yuzhe Lin, Lihua Liu, Yuzhen Mao, Rishabh, Jino Rohit, Yachao Shang, Parth Sharma, Qijia Shen, Xiangyu Shi, Yunmeng Shu, Ishneet Sukhvinder Singh, Zhilong Song, Tao Sun, Tanuj Taneja, Maoquan Wang, Yifeng Wang, Keli Wen, Bowei Xia, Chengxing Xie, Yao Xie, Yuqin Xie, Yujie Xiong, Huihui Xu, Tianqi Xu, Anjie Yang, Qianshuo Ye, Ziyu Ye, Lei Zhang, Puzhen Zhang, Qizheng Zhang, Tong Zhang, Wenjun Zhang, Yuwen Ebony Zhang, Zaibin Zhang, Zecheng Zhang, Zeyu Zhang, Yue Zhao, Yunfei Zhao, Waleed Alzarooni, Chios Chen, Liheng Chen, Sixiang Chen, Sizhou Chen, Lawrence Leroy Tze Yao Chieng, Wuzhenhan Dai, Tianyu Fu, Xin Guo, Zhaoyang Han, Jonathan Hedley, Enhao Huang, Siqi Huang, Xingyue Huang, Zhiqi Huang, Xiangru Jian, Shufan Jiang, Can Jin, Xuanfa Jin, Komal Kumar, Yueming Lai, Yutao Lai, Huatao Li, Hao Liang, Kevin Qinghong Lin, Tengxuan Liu, Zhuohan Long, Samuele Marro, Wei Pang, Kanglu Pei, Siyuan Qian, Rushi Qiang, Sisi Qu, Qiushi Sun, Ziyan Wang, Zhenhao Wong, Minghao Wu, Mingyan Wu, Qingpo Wuwu, Zhiheng Xi, Xiaofei Xie, Guochen Yan, Yingxuan Yang, Yuhang Yao, Rui Ye, Zhenfei Yin, Jialin Yu, Jiongchi Yu, Sukwon Yun, Boer Zhang, Guibin Zhang, Hejia Zhang, Junming Zhang, Kevin Zhang, Liwen Zhang, Xinnan Zhang, Zhiyu Zhao, Dongzhuoran Zhou, Heng Zhou, Yang Zhou, Yuqicheng Zhu, Zeyu Zhu, Boualem Benatallah, Abdelhamid Bouchachia, Josep Carmona, Siheng Chen, Tianlong Chen, Hisham Cholakkal, Yali Du, James Evans, Yi R. Fung, Tao Gui, Xi He, Ivan Laptev, Yiming Li, Francesco Pinto, Fabio Pizzati, Chen Qian, Kui Ren, Qibing Ren, Christian Schroeder, Mike Zheng Shou, Dacheng Tao, Athanasios V. Vasilakos, Benyou Wang, Yu Wang, Zhongyu Wei, Mengyue Yang, Zhaohui Yang, Chao Zhang, Shanghang Zhang, Weinan Zhang, Wentao Zhang, Liang Zheng, M. Tamer Özsu, Bernard Ghanem, Philip Torr
**arXiv:** [arxiv.org/abs/2612.18082](https://arxiv.org/abs/2612.18082)
**Summary:** CAMEL is an open-source framework for studying how agent systems scale with the number of agents, the environments they operate in, and their ability to evolve. The framework supplies modular components for both developers and coding agents, and the authors evaluate it on more than 30 benchmarks and applications.

---

### 6. NexTron: Next-Generation Training Engine for Frontier Models
**Authors:** Zhengqing Yuan, Jiahao Li, Qin Zhang
**arXiv:** [arxiv.org/abs/2612.20313](https://arxiv.org/abs/2612.20313)
**Summary:** NexTron keeps persistent training state in host RAM and only the active working set in GPU memory, overlapping transfers with computation. The authors report scaling mixture-of-experts pretraining to 224 H100s at 97.5% of linear throughput and full-parameter training of a 2.8-trillion-parameter model at a million-token context length.

---

### 7. SENS: Self-Evolving LLM via OPD for Needs-Driven Synthesis
**Authors:** Yanfei Zhang, Xu Lin, Gengsheng Li, Guanting Dong, Size Wu, Chengpeng Li, Xiaohui Wu, Shuwei Sun, Jiayi Zhang
**arXiv:** [arxiv.org/abs/2612.20551](https://arxiv.org/abs/2612.20551)
**Summary:** SENS uses disagreements between a model and its reinforcement-learned copy to generate problems that target remaining skill gaps, alternating on-policy distillation with reinforcement learning. On Qwen3-4B, nine rounds of self-generated training raised the average across six math benchmarks by 24.28 percentage points over the cold-start teacher.

---

### 8. HiDream Video: Advancing Physical and Causal Intelligence from Native Generation to Agentic, Programmable, and Interactive Worlds
**Authors:** Hao Ai, Qi Cai, Jingwen Chen, Yang Chen, Chengmin Gao, Zijian Gong, Dong Li, Yehao Li, Chang Liu, Tao Mei, Yingwei Pan, Yi Peng, Zhaofan Qiu, Zhen Shen, Leilei Shi, Liwu Xu, Jing Wang, Shipeng Wang, Yimeng Wang, Ting Yao, Kai Yu, Yiheng Zhang, Rui Zheng
**arXiv:** [arxiv.org/abs/2612.22396](https://arxiv.org/abs/2612.22396)
**Summary:** The HiDream report introduces one model for synchronized audiovisual generation and another that renders programmable, interactive environments with persistent state. Its new API World Bench tests physical consistency and responses to interventions across 38 task families and 1,064 episodes.

---

### 9. Track Action Model: Repurposing a 3D Point Tracker as a Generalizable Manipulation Policy
**Authors:** Jini Yang, Chenglin Cui, Seungryong Kim, Changjae Oh
**arXiv:** [arxiv.org/abs/2612.22942](https://arxiv.org/abs/2612.22942)
**Summary:** Track Action Model converts a pretrained 3D point tracker into a robot manipulation policy that predicts action sequences from one RGB-D observation and an instruction. Trained on synthetic data alone, it transferred without real-world training to tasks involving occlusion, distractors, and pouring in the authors' tests.

---

### 10. CoGrow: Agentic Co-Evolution for Mastering Long-Horizon Tasks
**Authors:** Kaichen He, Siyuan Cao, Zihao Wang, Yitao Liang, Zilong Zheng, Yiwu Zhong
**arXiv:** [arxiv.org/abs/2612.18192](https://arxiv.org/abs/2612.18192)
**Summary:** CoGrow uses execution feedback to improve low-level controllers with targeted reinforcement learning and revises the high-level planner when controller learning stalls. The authors report relative gains over their strongest baselines in Minecraft, Craftax, and RoboCasa.

---

### 11. Cheap to Adapt, Easy to Attack: Shared Adversarial Vulnerabilities Across Typed Decision Models
**Authors:** Tao Han, Haiyan Yin, Jie-Jing Shao
**arXiv:** [arxiv.org/abs/2612.16507](https://arxiv.org/abs/2612.16507)
**Summary:** The study finds that decision models adapted from the same backbone can share vulnerabilities even when the deployed model is private. The authors report that adversarial training mitigated the issue more consistently within its training domain and argue for defenses that account for model lineage.

---

### 12. PhysHow: Grounding Procedural Knowledge into Physical Experience
**Authors:** Jieneng Chen, Ruihong Shen, Chengxin Qian, Evans Han, Haowen Zhou, Sean Wu, Joshua B. Tenenbaum, Zhanpeng He, James Zou, Jiajun Wu
**arXiv:** [arxiv.org/abs/2612.17324](https://arxiv.org/abs/2612.17324)
**Summary:** PhysHow converts written procedures into physics simulations and uses scripted checks to validate whether the tasks can be completed. Practice in its 500-environment collection raised average success across two models from 25.0% to 37.5% on unseen tasks.

---

### 13. LiveSpace: Online Spatial Memory and Real-Time Reasoning for Streaming Spatial Intelligence
**Authors:** Youngbeom Yoo, Seoung Wug Oh, Seon Joo Kim
**arXiv:** [arxiv.org/abs/2612.18693](https://arxiv.org/abs/2612.18693)
**Summary:** LiveSpace builds a persistent 3D object memory and a temporal index as video arrives, then retrieves relevant evidence for a frozen multimodal model. On two benchmarks it improved accuracy over uniform frame sampling with the same model while keeping memory construction at the incoming stream rate.

---

### 14. MTVEdit-Bench: Benchmarking Editability and Audio-Visual Quality in Multi-Turn Video Editing
**Authors:** Lovart Research, Haofan Wang, Song Wu, Tianyu Lao, Yichen Gong
**arXiv:** [arxiv.org/abs/2612.20174](https://arxiv.org/abs/2612.20174)
**Summary:** MTVEdit-Bench measures editing success and audiovisual degradation across 350 chains of five or ten edits. The accompanying MTVEdit method trains on its own multi-turn rollouts and preserves audiovisual quality better than the compared systems, with a trade-off in average editing success against H3-Pika.

---

### 15. LoopServe: Efficient Serving of Looped Language Models at Loop-Step Granularity
**Authors:** Sukmin Cho, Jihoon Kim, Seungjae Moon, Sangjin Choi, Youngjin Kwon
**arXiv:** [arxiv.org/abs/2612.20507](https://arxiv.org/abs/2612.20507)
**Summary:** LoopServe schedules computation within each token for language models that repeat a shared Transformer block at adaptive depths. Across four models using per-request depth, the authors report 1.69 times the geometric-mean serving capacity of unmodified fixed-depth vLLM.

---

### 16. BiSeek: Repurposing Generative Video--Language Models for Fine-Grained Perception
**Authors:** Deshui Miao, Wenzhao Gao, Xingsen Huang, Xin Li, Haijun Zhang, Ming-Hsuan Yang
**arXiv:** [arxiv.org/abs/2612.20721](https://arxiv.org/abs/2612.20721)
**Summary:** BiSeek lets a generative video-language model's time- and space-indexed video representations incorporate the query before prediction. A single joint encoding supports temporal localization, boxes, and masks without generating an intermediate text answer, with leading results in the paper's ReVOS and GroundMoRe comparisons.

---

### 17. EraseAnything: A Unified Video Eraser for Objects and Overlays
**Authors:** Deshui Miao, Yun Pei, Xingsen Huang, Haijun Zhang, Xin Li, Ming-Hsuan Yang
**arXiv:** [arxiv.org/abs/2612.20776](https://arxiv.org/abs/2612.20776)
**Summary:** EraseAnything removes both selected objects and semantically specified overlays with one video model, including effects such as shadows or reflections beyond a selection mask. The paper introduces EraseKeep-Bench to measure erasure and background preservation separately and reports leading mixed-overlay results on that benchmark.

---

### 18. Flux Learns to Write
**Authors:** Onkar Susladkar, Tushar Prakash, Kiet A. Nguyen, Adheesh Sunil Juvekar, Tianjiao Yu, Yifan Shen, Sparsh Mittal, Inderjit S Dhillon, Xiaochen Zhao, Ismini Lourentzou
**arXiv:** [arxiv.org/abs/2612.06439](https://arxiv.org/abs/2612.06439)
**Summary:** UniFlux adapts a pretrained multimodal diffusion Transformer to produce longer text responses while retaining image-generation capabilities. Its reinforcement learning objective jointly rewards strong reasoning and image reconstruction, and the paper evaluates the resulting model across 11 understanding and generation benchmarks.

---

### 19. ArtRL: Adaptively Rewriting Tasks Online for Agentic RL
**Authors:** Yichuan Wang, Zhifei Li, Fangzhou Zhao, Jiacheng Zhu, Shuhua Yu, Tianyu Liu, Davide Italiano, Ravi Netravali, Tri Dao, Alex Dimakis, Ion Stoica, Matei Zaharia, Joseph E. Gonzalez
**arXiv:** [arxiv.org/abs/2612.21970](https://arxiv.org/abs/2612.21970)
**Summary:** ArtRL uses a coding agent to adjust training tasks when they are too easy or too hard, with a separate verifier to check rewritten tasks. Starting from 1,235 seed tasks, it took Qwen3.5-9B from 22.2% to 40.2% on Terminal-Bench 2.1, compared with 31.0% for fixed-task reinforcement learning.

---

### 20. Thanks for Failing: Better Test-Time Search from Wrong Attempts
**Authors:** Zirui Wang, Shishir G. Patil, Han Zhang, Wen Ye, Shixing Yu, Yichuan Wang, Qiuyang Mang, Tianyi Jin, Junwei Yu, Jiaxin Ge, Qi Qi, Vishrav Chaudhary, Trevor Darrell, Joseph E. Gonzalez, Ankit Ramchandani
**arXiv:** [arxiv.org/abs/2612.21487](https://arxiv.org/abs/2612.21487)
**Summary:** FLEx is a training-free decoding method that contrasts predictions from independent sampling and revisions conditioned on failed attempts. Across six benchmarks and eight models, it improved solve-at-eight by 3.3 percentage points over independent sampling and 11.5 points over sequential sampling on average.
