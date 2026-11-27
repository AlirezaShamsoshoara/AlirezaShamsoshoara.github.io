---
title: "Daily AI Papers — November 27, 2026"
date: 2026-11-27
permalink: /blog/ai-papers/2026/11/daily-ai-papers-11-27/
categories:
  - ai-paper-summary
tags:
  - daily-digest
  - agent-evaluation
  - world-models
  - efficient-language-models
---

### 1. Stable Gated DeltaNet-2: Understanding and Mitigating Recurrent State Instability
**Authors:** Xichong Zhang, Xixuan Hao, Zhichen Liu, Le Zhou, Zeyu Zhang, Boyu Chen, Mingfei Lu, Zehao Lin, Bo Tang, Yonggang Zhang, Linyun Liu, Feiyu Xiong, Jianlin Su, Zhiyu Li
**arXiv:** [arxiv.org/abs/2611.34051](https://arxiv.org/abs/2611.34051)
**Summary:** The paper traces long-context Gated DeltaNet-2 training failures to asymmetric erasure operators that amplify recurrent states, and proposes symmetric erasure with decay-regulated residual writing to stabilize them. Experiments on approximately 1.6B-parameter models report stable training, a 6.80-point improvement in 128K RULER retrieval, and a 0.62-point gain across nine downstream tasks over GDN-2.

---

### 2. OS-Omni: Benchmarking Generalist Computer-Using Agents on Long-Horizon Workflows Across Platforms
**Authors:** Hui Shen, Yunta Hsieh, Jianing Ma, Zhuoran Yin, Zhuhan Bao, Ziyuan Liu, Qi Han, Xiuqi Xu, Xianbang Wang, Wenhao Chai, Sihan Xu, Chenyang Zhao, Yanheng Shang, Dongfu Jiang, Rui Sun, Xingzhi Li, Chenqi Yin, Zesen Zhao, Boyuan Zheng, Jisen Li, Xiaoxia Wu, Ruoyan Zhang, Ruiyao Liu, Jing Xiong, He Xiao, Nan Zheng, Hangxiang Chen, Shengyang Tao, Deyang Luorong, Yifeng Liu, Jingxuan Zhang, Chaofan Tao, Yuren Wang, Jiaqi Mo, Rui Hu, Xing Wei, Xiaofeng Liu, Xin Xu, Han Wu, Mengyao Wen, Guobin Zhang, Shatong Zhu, Hei Ting Una Chan, Sicheng Chen, Kai Zhang, Mengkang Hu, Zhongwei Wan, Xin Wang, Chuanyang Zheng, Ziheng Zhang, Hengyuan Zhang, Zunhai Su, Kanzhi Cheng, Dehan Kong, Yian Wang, Hanrong Zhang, Jiawei Lu, Yifan Zhang, Junnan Li, Changyi Yang, Jintao Qu, Wenyao Gao, Jiaxuan Luo, Jiaxin Deng, Yuhao Chen, Xuesong Ye, Jingwen Gu, Yichi Zhang, Qun Lou, Shen Yan, Ben Athiwaratkun, Qiushi Sun, Mi Zhang, Ping Luo, Wenhu Chen, Ngai Wong
**arXiv:** [arxiv.org/abs/2611.34232](https://arxiv.org/abs/2611.34232)
**Summary:** OS-Omni evaluates long-horizon computer-use agents across Windows, Ubuntu, macOS, iOS, Android, and the web, with 300 initial tasks and executable final-state checks. The strongest evaluated agent reaches 68.5% average success against a 77.3% human reference, with particularly large gaps on iOS and macOS.

---

### 3. What a Forecasting Leaderboard Can Establish: Resolution Reporting for Zero-Shot Time-Series Models
**Authors:** Arya Sikder, Sriram Pillutla
**arXiv:** [arxiv.org/abs/2611.31619](https://arxiv.org/abs/2611.31619)
**Summary:** Vernier measures how small a performance difference a time-series forecasting leaderboard can distinguish using its published per-dataset scores. Across the studied boards, most neighboring ranks are not statistically resolvable, and pool-dependent ranking rules can reverse top-ten pairs without either model being rerun.

---

### 4. Solve Vision with Code: Coding Agents Are Stronger Visual Reasoners Than Video Models
**Authors:** Dezhi Luo, Fengyuan Yu, Haotian Zhang, Zehong Zhao, Ran Ji, Siyuan An, Huayi Qin, Qingying Gao, Zhongang Cai, Lei Yang, Ziqi Huang, Ruisi Wang, Maijunxian Wang, Hokin Deng
**arXiv:** [arxiv.org/abs/2611.34813](https://arxiv.org/abs/2611.34813)
**Summary:** The study compares coding agents that render answer videos with video generators under identical inputs and rule-based evaluation on 500 visual-reasoning instances. Three closed-model coding agents score 0.893 to 0.923, each more than 0.22 above the strongest video model, supporting program synthesis for tasks computable from a first frame and prompt.

---

### 5. ProxyGenBench: Benchmarking Proxy-Guided Video Generation
**Authors:** Zhenchen Tang, Haolin Lu, Songlin Yang, Xiaotong Zhao, Ran Zhang, Bo Peng, Shuai Li, Haotian Fan, Haobin Zhong, Yanni Zhang, Songlian Li, Ning Zhang, Xun Gao, Alan Zhao, Jing Dong
**arXiv:** [arxiv.org/abs/2611.34457](https://arxiv.org/abs/2611.34457)
**Summary:** ProxyGenBench evaluates video generation guided by structural proxies across 312 cases from 60 scenes, testing structure preservation, missing-content completion, and multimodal condition binding. Evaluations of five generators show that proxies improve spatiotemporal control, but more detailed proxies can impair completion and strong structural adherence does not guarantee correct binding.

---

### 6. Entangle: Scaling Human-Video In-Context World-Action Models across Unseen Tasks and Contexts
**Authors:** Chendong Xiang, Chengwen Zhang, Ruowen Zhao, Zeyuan Wang, Shuhe Huang, Rongxu Cui, Min Zhao, Fan Bao, Hengkai Tan, Jun Zhu
**arXiv:** [arxiv.org/abs/2611.28732](https://arxiv.org/abs/2611.28732)
**Summary:** Entangle conditions a world-action model on one human demonstration video and robot observations, using temporally aligned synthetic contexts and contrastive training to discourage task-identity shortcuts. Without task-specific fine-tuning, it reports 83.5/100 across six unseen real-robot tasks and 69.5% success on seven unseen RoboTwin tasks, with transfer to rearranged layouts and substituted tools.

---

### 7. StateWeaver: Multi-Agent Coordination of Story-State Transitions for Long-Horizon Video Generation
**Authors:** Modi Jin, Xuying Zhang, Yijing Guo, Haoran Li, Yanwen Ma, Jing Wang, Chenyu Ge, Ming-Ming Cheng, Haoyang Huang
**arXiv:** [arxiv.org/abs/2611.34290](https://arxiv.org/abs/2611.34290)
**Summary:** StateWeaver coordinates video-generation agents through explicit visual asset states, review-driven reference updates, and cross-shot state inheritance. Hierarchical task and repair contexts help manage accumulated history, and the authors report improved long-video consistency across benchmarks with predefined and autonomously planned storyboards.

---

### 8. DRBench Pro: A Knowledge-Centric Benchmark for Professional Deep Research Agents
**Authors:** Han Huang, Yuchen Yan, Xingyu Wu, Yijun Li, Chao Deng, Jie Liu, Jin Ma, Yongliang Shen
**arXiv:** [arxiv.org/abs/2611.34852](https://arxiv.org/abs/2611.34852)
**Summary:** DRBench Pro evaluates deep research reports through structured knowledge trees, measuring breadth across research directions and depth along related knowledge chains. Its 144 cases span 24 domains and 44,102 rubrics, and the best of 16 evaluated agents reaches 57.04% overall coverage.

---

### 9. ShowNow: Fine-Grained Speculative Streaming for Responsive World Models
**Authors:** Yiren Song, Guian Fang, Mike Zheng Shou
**arXiv:** [arxiv.org/abs/2611.34693](https://arxiv.org/abs/2611.34693)
**Summary:** ShowNow prepares action-conditioned video futures during playback and commits at single-latent granularity to reduce interactive world-model response latency. A 5B model sustains 480p generation at 16 fps with eight prepared futures on one H100, while the reported ViZDoom deployment reduces median input-to-display latency from 620 to 208 milliseconds.

---

### 10. Letting Models Manage Their Own Context: Where We Stand
**Authors:** Alessio Devoto, Avinash Vem, Tara Safavi, Sanjay Kariyappa, Yu-Hsuan Tseng, Paul Furgale, Ricardo Silveira Cabral
**arXiv:** [arxiv.org/abs/2611.34147](https://arxiv.org/abs/2611.34147)
**Summary:** The study lets models decide when and what to compact through a context API, comparing model-driven and harness-driven management on document research and machine-learning engineering across 8K to 512K token budgets. Effective API use improves accuracy and can reduce input tokens, while reusing unchanged-suffix KV caches cuts prefill compute by up to 15% per request without measurable accuracy loss.

---

### 11. WorldBridge: Bridging Scattered Views for Coherent 3D World Generation
**Authors:** Weilong Yan, Jingyu Hu, Hongli Xu, Yifan Zhan, Beibei Lin, Anbang Wang, Qinqian Lei, Jingwei Huang, Robby T. Tan
**arXiv:** [arxiv.org/abs/2611.34079](https://arxiv.org/abs/2611.34079)
**Summary:** WorldBridge generates coherent 3D worlds from scattered reference images with little or no overlap by combining global scene context with temporal and spatial reference attention. Reprojection-guided test-time optimization improves reference fidelity, and a new benchmark evaluates generation from low-overlap references with reported gains over existing methods.

---

### 12. Boundary-Aware Policy Learning for Agent-Orchestrated Robot Manipulation
**Authors:** Kaipeng Fang, Yuhao Wang, Ji Zhang, Yunsong Zhou, Jingkuan Song, Lianli Gao
**arXiv:** [arxiv.org/abs/2611.32238](https://arxiv.org/abs/2611.32238)
**Summary:** Boundary-Aware Policy Learning trains visuomotor policies with explicit, wider handoff regions and expands those regions using curated successful agent-policy rollouts. The authors report 98.4% success in randomized RoboTwin 2.0 scenes, improvements exceeding 26 percentage points over the strongest baseline across their evaluations, and reduced API cost and execution time.

---

### 13. Demystifying the Autoresearch Harness: How Context and Skills Shape Self-Evolving Agents
**Authors:** Kelvin Kiu-Wai Tam, Newt Hue-Nam K. Nguyen, Tianshi Zheng, Yunxiang Mo, Weihan Li, Zhongwei Xie, Chiu Yeung Tang, Jui-Yu Ho, Yangqiu Song, Ginny Y. Wong, Simon See
**arXiv:** [arxiv.org/abs/2611.28244](https://arxiv.org/abs/2611.28244)
**Summary:** The study isolates context and skill-management choices in autoresearch harnesses, finding that accessible records of past attempts outperform rolling summaries and selective deletion of unused lessons is more effective on average than consolidation. Combining context folding and skill deletion, MLEvolver reports a 72.7% MLE-Bench Lite medal rate and a 94% KernelBench Level 3 fast-one score under matched inference budgets.

---

### 14. Lost in Translation, Not in Confidence: Benchmarking and Calibrating Multilingual Decision Models
**Authors:** Mingzhe Du, Thong Thanh Nguyen, Nguyen Tran Cong Duy, See-Kiong Ng, Luu Anh Tuan
**arXiv:** [arxiv.org/abs/2611.33307](https://arxiv.org/abs/2611.33307)
**Summary:** An evaluation of 25 open-weight decision models on 17 tasks in 14 languages finds that accuracy falls outside English faster than confidence, undermining English-calibrated thresholds. Controlled fine-tuning narrows but does not eliminate the gaps, and LLM-translated test items systematically understate them compared with human-translated items.

---

### 15. Speak When You See It: Proactive Task Assistants Should Wait for Evidence, Not the Clock
**Authors:** Bohe Chen
**arXiv:** [arxiv.org/abs/2611.30895](https://arxiv.org/abs/2611.30895)
**Summary:** The paper shows that proactive physical-task benchmarks can reward elapsed-time shortcuts, with video-blind policies matching or exceeding published per-step results. Evidence-Contrastive Training pairs examples at the same elapsed time, enabling a 2B model trained on 209 videos to surpass this video-blind frontier and transfer evidence-sensitive decisions to another benchmark.

---

### 16. Single-Database Rewards Are Hackable: Counterfactual Execution for Trustworthy Text-to-SQL RL
**Authors:** Shreshth Rai, Rishii Kumar Singh, Aksh Aggarwal
**arXiv:** [arxiv.org/abs/2611.34363](https://arxiv.org/abs/2611.34363)
**Summary:** Counterfactual-database rewards evaluate text-to-SQL queries on hidden generated database copies to catch incorrect queries that happen to match a reference on one database. Strict rewards sharply reduce fully rewarded hacks in synthetic audits, but a three-seed GRPO study finds no in-domain improvement and only a small, seed-sensitive Spider gain.

---

### 17. Evaluation-Free Recursive Self-Improvement for Coding Agents
**Authors:** Zhe Ren, Guowei Rong, Yimeng Chen, Nanbo Li, Piotr Piękos, Mateusz Ostaszewski, Dandan Guo, Jürgen Schmidhuber
**arXiv:** [arxiv.org/abs/2611.21056](https://arxiv.org/abs/2611.21056)
**Summary:** Explore-then-Integrate improves coding agents by independently implementing proposed mechanisms and integrating compatible changes without downstream candidate-task evaluations inside the evolution loop. On SWE-bench Pro, it raises the initial agent score from 60.0% to 85.6% and reduces observed evolution time relative to evaluated self-improvement baselines, with additional cross-benchmark transfer results.

---

### 18. Revisiting LLMs as Context Engineers
**Authors:** Junrui Zhang, Zeyu Xu, Runchuan Zhu, Jie Peng, Long Zhang, Zixin Ding, Jiaxin Lin, Kai Wang, Jianmin Ji, Junyuan Hong
**arXiv:** [arxiv.org/abs/2611.30494](https://arxiv.org/abs/2611.30494)
**Summary:** The study benchmarks LLM-based context engineering across reasoning patterns and 8B model families, finding no universally best approach and no consistent gains from increased model size or generation iterations. Performance gains decline as reasoning failures become more diverse, suggesting that extracting generalizable lessons from heterogeneous failures remains a bottleneck.

---

### 19. When an AI agent makes a mistake in a database, what decides the damage?
**Authors:** Abdullah Kaya, Cevheri Bozoglan, Yusuf Gundogdu
**arXiv:** [arxiv.org/abs/2611.30483](https://arxiv.org/abs/2611.30483)
**Summary:** This preregistered study combines scripted database mistakes and model-driven hazardous tasks across multiple database engines to examine damage, permission controls, and recovery. The authors find that default engines differ more in what can be undone than in what mistakes destroy, while emphasizing limited hypothesis support, uninformative tests, and exploratory post-hoc analyses.

---

### 20. AIChipBench: Benchmarking LLM Agents for Automated AI Accelerator Design
**Authors:** Guangyuan Wang, Chengran Li, Minchen Luo, Jichen Feng, Mengdi Wang, Yifan Zhang
**arXiv:** [arxiv.org/abs/2611.33093](https://arxiv.org/abs/2611.33093)
**Summary:** AIChipBench evaluates coding agents that implement quantized language-model decoders in synthesizable RTL, checking stored state as well as outputs and testing resets, stalls, and synthesis. State-mismatch feedback improves acceptance by 25.0 to 46.9 percentage points in matched comparisons, yet 45 of 69 initially accepted designs fail when regraded on new sequences and conditions.
