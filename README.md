<!-- Generated from README_HANDCRAFT.md. Do not edit directly. -->
# VCC Awesome

https://vcc-szu.github.io/

Data: data/ (single source). UI: src/. Assets: public/assets/. Scripts: scripts/.

Run npm ci then npm run dev. Build: npm run build.

Edit data/awesome.json to maintain Awesome entries. Each entry has an ID, title, short description, time, a single preview image path relative to public/, one topic, tags, and at least one downloadable Code or Dataset resource. Use Research Work for papers, research code, and datasets. Use Toykit for skills and tools. Use YYYY-MM-DD for a known publication or release date, or YYYY when only the year is known. Put display text such as SIGGRAPH 2026 in the description. Give multiple links of the same type distinct labels. Keep existing IDs stable. The website, README, and RSS use the same resource list.

Edit data/awesome_filters.json to choose pinned tags and the number of ordinary tags shown before More. Pinned and displayed ordinary tags are alphabetized. The collapsed list selects ordinary tags by frequency across the full catalog.

Source repository: https://github.com/vcc-szu/vcc-szu.github.io

## Maintain Posts
Edit data/posts.json to select organization discussion URLs in display order. GitHub Actions synchronizes public discussion summaries at deployment and daily. Locally run node scripts/sync-posts.mjs with gh authenticated before npm run dev. Discussion content remains on GitHub.

Each posts.json entry supports tags: an array of text labels, e.g. ["Guide", "GitHub"]. Tags are collected automatically for Posts filters; multiple selected tags must all match. Search includes title, full text, author and tags.

Posts may define an optional summary string in data/posts.json. Cards show only this editorial summary; missing or empty summaries render no preview.

Run `node scripts/sync-posts.mjs` then `node scripts/generate-readme.mjs` to refresh the tables locally. Edit README_HANDCRAFT.md for README prose and layout. README.md is generated; do not edit it directly.

## Awesome

| Title | Description | Tags | Access |
| --- | --- | --- | --- |
| Paper-to-Mobile-EPUB: Reflowing Research PDFs for Mobile Reading | Codex Skill · PDF to EPUB | Skill | [Code](https://github.com/vcc-szu/SKILL-MD/tree/main/paper-to-mobile-epub) |
| Zero-Shot 3D Question Answering via Hierarchical View-to-Token Transportation | ICML 2026 | 3D Scene Understanding · 3D Question Answering | [Code](https://github.com/alivecat05/KeyVT) |
| Tail Cues, Principal Corrections: Plug-and-Play Rectification for Open-Set Test-Time Adaptation | NeurIPS 2026 | Robust Learning &amp; Domain Adaptation · Test-Time Adaptation | [Code](https://github.com/ekyle0522/TALOR) |
| SynMVCrowd: A Large Synthetic Benchmark for Multi-View Crowd Counting and Localization | IJCV 2026 | Crowd Analysis · Crowd Counting · Crowd Localization · Benchmark · Dataset | [Code](https://github.com/zqyq/SynMVCrowd) |
| StrokeFusion: Vector Sketch Generation via Joint Stroke-UDF Encoding and Latent Sequence Diffusion | AAAI 2026 | Image Generation &amp; Editing · Sketch Generation · Diffusion Models | [Code](https://github.com/doudin404/StrokeFusion) |
| SketchFlow: Zero-Shot Vector Sketch Generation via GMM Prior Flow in CLIP Latent Space | ACM SIGGRAPH Asia 2026 | Image Generation &amp; Editing · Sketch Generation · Zero-Shot Learning | [Code](https://github.com/doudin404/SketchFlow) |
| SemPA: Improving Sentence Embeddings of Large Language Models through Semantic Preference Alignment | ACL 2026 Findings | Large Language Models · Text Embedding | [Code](https://github.com/szu-tera/SemPA) |
| Segmenting Geometric Textures of 3D Meshes | PG 2026 Best Conference Paper Honorable Mention | Geometry Processing · Texture Analysis | [Dataset · DTSet](https://drive.google.com/file/d/1L4NYpjHaxBbNGCjAfcnmF4GNFnVwu0RM/view?usp=sharing) |
| PointLLM-R: Enhancing 3D Point Cloud Reasoning via Chain-of-Thought | ACM SIGGRAPH 2026 | 3D Scene Understanding · 3D Question Answering · LLM Reasoning | [Code](https://github.com/Xqle/PointLLM-R) |
| OBBSeg: Irregular Lesion Segmentation under Oriented Bounding Box Annotations | ECCV 2026 | Visual Recognition · Medical Image Segmentation | [Code](https://github.com/StarLxc3/OBBSeg) |
| NILE: Nested Interleaving of Low-Dimensional Elements | ACM TOG &amp; SIGGRAPH 2026 | Geometry Processing · Point Sampling | [Code](https://github.com/abdallagafar/nile) |
| Multi-view Optimal Transport for Multi-view Crowd Localization and Tracking | IJCV 2026 | Crowd Analysis · Crowd Localization · Crowd Tracking · Optimal Transport | [Code](https://github.com/zqyq/MVOT-Track) |
| Multi-view Crowd Tracking Transformer with View-Ground Interactions Under Large Real-World Scenes | CVPR 2026 | Crowd Analysis · Crowd Tracking · Transformers | [Code](https://github.com/zqyq/MVTrackTrans) |
| Improving Sparse Autoencoder with Dynamic Attention | CVPR 2026 | Representation Learning · Sparse Autoencoding | [Code](https://github.com/qyj-bkjx/Sparsemax-SAE) |
| Iconix: Controlling Semantics and Style in Progressive Icon Grids Generation | ACM CHI 2026 | Image Generation &amp; Editing · Icon Generation | [Code](https://github.com/Young-Allen/Iconix) |
| EnvSocial-Diff: A Diffusion-Based Crowd Simulation Model with Environmental Conditioning and Individual-Group Interaction | ICLR 2026 | Human Motion &amp; Crowd Simulation · Crowd Simulation · Diffusion Models | [Code](https://github.com/zqyq/EnvSocial-Diff) |
| EmoStyle: Emotion-Driven Image Stylization | CVPR 2026 | Image Generation &amp; Editing · Image Stylization · Visual Emotion Generation | [Code](https://github.com/JingyuanYY/EmoStyle) |
| EmoStory: Emotion-Aware Story Generation | ICME 2026 (Oral) | Large Language Models | [Code](https://github.com/JingyuanYY/EmoStory) |
| EmoCtrl: Controllable Emotional Image Content Generation | ACM MM 2026 | Image Generation &amp; Editing · Image Generation · Visual Emotion Generation | [Code](https://github.com/JingyuanYY/EmoCtrl) |
| DySem: Uncovering Dynamic Semantic Components of Large Language Models for Calculating Semantic Textual Similarity | EMNLP 2026 Main Conference | Large Language Models · Semantic Textual Similarity | [Code](https://github.com/szu-tera/DySem) |
| Cycle-Consistent Tuning for Layered Image Decomposition | CVPR 2026 | Image Generation &amp; Editing · Image Decomposition | [Code](https://github.com/edward3862/ImgDecom) |
| CRAB: Cuboid-based Representation for As-built BIM from Point Clouds | ACM SIGGRAPH Asia 2026 | 3D Reconstruction · Building Reconstruction · Shape Abstraction | [Dataset](https://huggingface.co/datasets/congyuxiaoyoudao/CrabSet) |
| CARE: Class-Adaptive Expert Consensus for Reliable Learning with Long-Tailed Noisy Labels | ICML 2026 | Robust Learning &amp; Domain Adaptation · Long-Tailed Recognition · Learning with Noisy Labels | [Code](https://github.com/qwq123-study/CARE) |
| Beyond Majority Voting: Towards Fine-Grained and More Reliable Reward Signal for Test-Time Reinforcement Learning | ACL 2026 Main Conference | Large Language Models · LLM Reasoning · Reinforcement Learning | [Code](https://github.com/szu-tera/SCOPE) |
| Back to Source: Open-Set Continual Test-Time Adaptation via Domain Compensation | CVPR 2026 | Robust Learning &amp; Domain Adaptation · Continual Test-Time Adaptation | [Code](https://github.com/ekyle0522/DOCO) |
| Augmented Radiance Field: A General Framework for Enhanced Gaussian Splatting | ICLR 2026 | Neural Rendering · Radiance Field Modeling · Gaussian Splatting | [Code](https://github.com/XiaoXinyyx/AuGS_Code) |
| Assessment of Generative Named Entity Recognition in the Era of Large Language Models | EMNLP 2026 Findings | Large Language Models · Named Entity Recognition · Empirical Study | [Code](https://github.com/szu-tera/LLMs4NER) |
| AnchorMem: Anchored Facts with Associative Contexts for Building Memory in Large Language Models | ACL 2026 Findings | Large Language Models · LLM Memory | [Code](https://github.com/szu-tera/AnchorMem) |
| Abstraction in Style: Image Style Transfer Beyond Texture and Color | ACM SIGGRAPH 2026 | Image Generation &amp; Editing · Style Transfer | [Code](https://github.com/SCII-HKUST/abstraction-in-style) |
| View Transformation Robustness for Multi-View 3D Object Reconstruction with Reconstruction Error-Guided View Selection | AAAI 2025 | 3D Reconstruction · Surface Reconstruction · Multi-View Learning | [Code](https://github.com/zqyq/VTR) |
| StructLayoutFormer: Conditional Structured Layout Generation via Structure Serialization and Disentanglement | IEEE TVCG 2025 | Layout Generation · Structured Layout Generation · Representation Disentanglement | [Code](https://github.com/Teagrus/StructLayoutFormer) |
| Ranked Voting Based Self-Consistency of Large Language Models | ACL 2025 Findings | Large Language Models · LLM Reasoning | [Code](https://github.com/szu-tera/RankedVotingSC) |
| Out-of-Distribution Detection with Prototypical Outlier Proxy | AAAI 2025 | Robust Learning &amp; Domain Adaptation · Out-of-Distribution Detection | [Code](https://github.com/GMR523/POP) |
| LDIR: Low-Dimensional Dense and Interpretable Text Embeddings with Relative Representations | ACL 2025 Findings | Large Language Models · Text Embedding · Representation Compression | [Code](https://github.com/szu-tera/LDIR) |
| HoLa: B-Rep Generation Using a Holistic Latent Representation | ACM TOG &amp; SIGGRAPH 2025 | 3D Generation · B-Rep Generation | [Code](https://github.com/yilinliu77/HoLa-Brep) |
| EmoEdit: Evoking Emotions through Image Manipulation | CVPR 2025 | Image Generation &amp; Editing · Image Editing · Visual Emotion Generation | [Code](https://github.com/JingyuanYY/EmoEdit) |
| Creative Blends of Visual Concepts | ACM CHI 2025 | Image Generation &amp; Editing · Visual Concept Blending | [Code](https://github.com/ZhenyaoZhang/Creative-Blends-of-Visual-Concepts) |
| CLR-Wire: Towards Continuous Latent Representations for 3D Curve Wireframe Generation | ACM SIGGRAPH 2025 | 3D Generation · Wireframe Generation | [Code](https://github.com/qixuema/CLR-Wire) |
| Attention Distillation: A Unified Approach to Visual Characteristics Transfer | CVPR 2025 | Image Generation &amp; Editing · Style Transfer | [Code](https://github.com/xugao97/AttentionDistillation) |
| Sticky Links: Encoding Quantitative Data of Graph Edges | IEEE TVCG 2024 | Information Visualization · Graph Visualization | [Code](https://github.com/SZUVIZ/StickyLinks) |
| Split-and-Fit: Learning B-Reps via Structure-Aware Voronoi Partitioning | ACM TOG &amp; SIGGRAPH 2024 | 3D Reconstruction · Surface Reconstruction | [Code](https://github.com/yilinliu77/NVDNet) |
| Point-StyleGAN: Multi-Scale Point Cloud Synthesis with Style Modulation | CAGD &amp; GMP 2024 | 3D Generation · Point Cloud Generation · GANs | [Code](https://github.com/xuchengvcc/PointStyleGAN) |
| Multi-View People Detection in Large Scenes via Supervised View-Wise Contribution Weighting | AAAI 2024 | Crowd Analysis · Multi-View People Detection | [Code](https://github.com/zqyq/Multi-view-People-Detection-in-Large-Scenes-via-Supervised-View-wise-Contribution-Weighting) |
| Mahalanobis Distance-Based Multi-View Optimal Transport for Multi-View Crowd Localization | ECCV 2024 | Crowd Analysis · Crowd Localization · Optimal Transport | [Code](https://github.com/zqyq/Mahalanobis-Distance-based-Multi-view-Optimal-Transport-for-Multi-view-Crowd-Localization) |
| MATTopo: Topology-Preserving Medial Axis Transform with Restricted Power Diagram | ACM TOG &amp; SIGGRAPH Asia 2024 | Geometry Processing · Skeleton Extraction | [Code](https://github.com/ningnawang/MATTopo) |
| LGTM: Local-to-Global Text-Driven Human Motion Diffusion Models | ACM TOG &amp; SIGGRAPH 2024 | Human Motion &amp; Crowd Simulation · Human Motion Generation · Diffusion Models | [Code](https://github.com/L-Sun/LGTM) |
| InterFusion: Text-Driven Generation of 3D Human-Object Interaction | ECCV 2024 | Human Motion &amp; Crowd Simulation · Human-Object Interaction Generation | [Code](https://github.com/sisidai/InterFusion) |
| Generating Non-Stationary Textures Using Self-Rectification | CVPR 2024 | Texture &amp; Material · Texture Synthesis | [Code](https://github.com/xiaorongjun000/Self-Rectification) |
| Generating 3D House Wireframes with Semantics | ECCV 2024 | 3D Generation · Wireframe Generation | [Code](https://github.com/3d-house-wireframe/3dwire) · [Dataset](https://drive.google.com/drive/folders/1omp0mBoR8Z4jdHGM4V3699qO59fHfGhm?usp=sharing) |
| Feature Fusion from Head to Tail for Long-Tailed Visual Recognition | AAAI 2024 | Robust Learning &amp; Domain Adaptation · Long-Tailed Recognition | [Code](https://github.com/Keke921/H2T) |
| FRI-Net: Floorplan Reconstruction via Room-Wise Implicit Representation | ECCV 2024 | 3D Reconstruction · Floorplan Reconstruction · Implicit Neural Representations | [Code](https://github.com/Daisy-1227/FRI-Net) |
| EmoGen: Emotional Image Content Generation with Text-to-Image Diffusion Models | CVPR 2024 | Image Generation &amp; Editing · Image Generation · Visual Emotion Generation · Diffusion Models | [Code](https://github.com/JingyuanYY/EmoGen) |
| Deformable One-Shot Face Stylization via DINO Semantic Guidance | CVPR 2024 | Image Generation &amp; Editing · Image Stylization · One-Shot Learning | [Code](https://github.com/zichongc/DoesFS) |
| Adjusting Logit in Gaussian Form for Long-Tailed Visual Recognition | IEEE Transactions on Artificial Intelligence 2024 | Robust Learning &amp; Domain Adaptation · Long-Tailed Recognition | [Code](https://github.com/Keke921/GCLLoss) |
| Adapt PointFormer: 3D Point Cloud Analysis via Adapting 2D Visual Transformers | ECAI 2024 | 3D Scene Understanding · Transformers | [Code](https://github.com/Dali936/APF) |
| UrbanBIS: A Large-Scale Benchmark for Fine-Grained Urban Building Instance Segmentation | SIGGRAPH 2023 | 3D Scene Understanding · 3D Instance Segmentation · Dataset · Benchmark | [Code](https://github.com/fullcyxuc/B-Seg) |
| TwinTex: Geometry-Aware Texture Generation for Abstracted 3D Architectural Models | ACM TOG &amp; SIGGRAPH Asia 2023 | Texture &amp; Material · Texture Generation | [Code](https://github.com/Ligo04/TwinTex) |
| Semi-Weakly Supervised Object Kinematic Motion Prediction | CVPR 2023 | 3D Scene Understanding · Object Motion Prediction · Weakly Supervised Learning | [Code](https://github.com/GengxinLiu/SWMP) |
| ScanBot: Autonomous Reconstruction via Deep Reinforcement Learning | SIGGRAPH 2023 | Robotics · Autonomous Scanning · Active Reconstruction · Reinforcement Learning | [Code](https://github.com/HezhiCao/Scanbot) |
| Neural Texture Synthesis with Guided Correspondence | CVPR 2023 | Texture &amp; Material · Texture Synthesis | [Code](https://github.com/EliotChenKJ/Guided-Correspondence-Loss) |
| Neural Packing: From Visual Sensing to Reinforcement Learning | ACM TOG &amp; SIGGRAPH Asia 2023 | Robotics · Robotic Packing · Reinforcement Learning | [Code](https://github.com/Juzhan/Neural-Packing) |
| NIFT: Neural Interaction Field and Template for Object Manipulation | ICRA 2023 | Robotics · Object Manipulation | [Code](https://github.com/zzilch/NIFT) |
| Interaction-Driven Active 3D Reconstruction with Object Interiors | ACM TOG &amp; SIGGRAPH Asia 2023 | 3D Reconstruction · Active Reconstruction | [Code](https://github.com/Salingo/Interaction-Driven-Reconstruction) |
| EmoSet: A Large-Scale Visual Emotion Dataset with Rich Attributes | ICCV 2023 | Visual Recognition · Dataset | [Code](https://github.com/JingyuanYY/EmoSet) |
| Active Self-Training for Weakly Supervised 3D Scene Semantic Segmentation | CVM 2023 | 3D Scene Understanding · 3D Semantic Segmentation · Weakly Supervised Learning | [Code](https://github.com/GengxinLiu/ActiveST) |
| ARO-Net: Learning Implicit Fields from Anchored Radial Observations | CVPR 2023 | 3D Reconstruction · Implicit Neural Representations | [Code](https://github.com/yizhiwang96/ARO-Net) |
| Shape Completion with Points in the Shadow | SIGGRAPH Asia 2022 | Geometry Processing · Shape Completion | [Code](https://github.com/zhangbowen-wx/Shape-Completion-with-Points-in-the-Shadow) |
| Self-Supervised Color-Concept Association via Image Colorization | IEEE TVCG &amp; InfoVis 2022 | Image Generation &amp; Editing · Image Colorization · Self-Supervised Learning | [Code](https://github.com/ZiqiYe77/CCAIC) |
| Photo-to-Shape Material Transfer for Diverse Structures | ACM TOG &amp; SIGGRAPH 2022 | Texture &amp; Material · Material Transfer | [Code](https://github.com/XiangyuSu611/TMT) |
| Learning High-DOF Reaching-and-Grasping via Dynamic Representation of Gripper-Object Interaction | ACM TOG &amp; SIGGRAPH 2022 | Robotics · Robotic Grasping | [Code](https://github.com/qijinshe/IBS-Grasping) |
| Hierarchical Layout Blending with Recursive Optimal Correspondence | ACM TOG &amp; SIGGRAPH Asia 2022 | Layout Generation · Layout Blending | [Code](https://github.com/lyf7115/LayoutBlending) |
| Enhancing Static Charts with Data-Driven Animations | IEEE TVCG 2022 | Information Visualization · Chart Animation | [Code](https://github.com/vizgroup/DynamicEffect) |
| Consistent Two-Flow Network for Tele-Registration of Point Clouds | IEEE TVCG 2022 | 3D Reconstruction · Point Cloud Registration | [Code](https://github.com/Salingo/CTF-Net) |
| Capturing, Reconstructing, and Simulating: The UrbanScene3D Dataset | ECCV 2022 | 3D Reconstruction · Scene Reconstruction · Dataset | [Dataset](https://www.dropbox.com/sh/tx8n48ayjxjp9su/AACoNqF8VOosMvHXL1sDl4Qaa?dl=0) |
| Autonomous Outdoor Scanning via Online Topological and Geometric Path Optimization | IEEE Transactions on Intelligent Transportation Systems 2022 | Robotics · Autonomous Scanning · Path Planning | [Code](https://github.com/alualu628628/Autonomous-Outdoor-Scanning-via-Online-Topological-and-Geometric-Path-Optimization) |
| Asynchronous Collaborative Autoscanning with Mode Switching for Multi-Robot Scene Reconstruction | SIGGRAPH Asia 2022 | Robotics · Autonomous Scanning · Scene Reconstruction | [Code](https://github.com/GuoJunfu-tech/sem_co_scan) |
| UprightRL: Upright Orientation Estimation of 3D Shapes via Reinforcement Learning | CGF &amp; PG 2021 | Geometry Processing · Shape Orientation · Reinforcement Learning | [Code](https://github.com/RunningChen/UprightRL) |
| TreePartNet: Neural Decomposition of Point Clouds for 3D Tree Reconstruction | ACM TOG &amp; SIGGRAPH Asia 2021 | Geometry Processing · Shape Decomposition | [Code](https://github.com/marktube/TreePartNet) |
| Shape-Driven Coordinate Ordering for Star Glyph Sets via Reinforcement Learning | IEEE TVCG 2021 | Information Visualization · Glyph Design · Reinforcement Learning | [Code](https://github.com/Bachery/Shape-driven-Coordinate-Ordering) |
| Modeling Just Noticeable Differences in Charts | IEEE TVCG &amp; InfoVis 2021 | Information Visualization · Chart Perception | [Code](https://github.com/deardeer/JND-in-Charts) |
| TAP-Net: Transport-and-Pack Using Reinforcement Learning | ACM TOG &amp; SIGGRAPH Asia 2020 | Robotics · Robotic Packing · Reinforcement Learning | [Code](https://github.com/Juzhan/TAP-Net) |
| Inverse Procedural Modeling of Branching Structures by Inferring L-Systems | ACM Transactions on Graphics (Present at SIGGRAPH 2020) | 3D Generation · Procedural Modeling | [Code](https://github.com/jianweiguo/IPML2d) |
| Graph2Plan: Learning Floorplan Generation from Layout Graphs | ACM TOG &amp; SIGGRAPH 2020 | Layout Generation · Floorplan Generation | [Code](https://github.com/HanHan55/Graph2plan) |
| Exploring Visual Information Flows in Infographics | ACM CHI 2020 | Information Visualization · Infographic Analysis | [Code](https://github.com/wangchufeng/Narrative-flow-web) |
| Differentiable Refraction-Tracing for Mesh Reconstruction of Transparent Objects | ACM TOG &amp; SIGGRAPH Asia 2020 | 3D Reconstruction · Transparent Object Reconstruction | [Code](https://github.com/lvjiahui/DRT) · [Dataset · Scanned meshes](https://github.com/lvjiahui/DRT/tree/master/data) |
| ZigZagNet: Fusing Top-Down and Bottom-Up Context for Object Segmentation | CVPR 2019 | Visual Recognition · Object Segmentation | [Code](https://github.com/sitingshen/Detectron-ZZNet) |
| Winglets: Visualizing Association with Uncertainty in Multi-Class Scatterplots | IEEE TVCG &amp; InfoVis 2019 | Information Visualization · Scatterplot Visualization | [Code](https://github.com/DarkDisasters/Winglets) |
| SAGNet: Structure-Aware Generative Network for 3D-Shape Modeling | ACM TOG &amp; SIGGRAPH 2019 | 3D Generation · 3D Shape Generation | [Code](https://github.com/zhijieW94/SAGNet) |
| RPM-Net: Recurrent Prediction of Motion and Parts from Point Cloud | ACM TOG &amp; SIGGRAPH Asia 2019 | 3D Scene Understanding · Object Motion Prediction · Object Part Segmentation | [Code](https://github.com/Salingo/RPM-Net) · [Dataset](https://www.dropbox.com/scl/fi/fbtky0skzy2er77b0bbs3/RPM-Net_data.zip?rlkey=3odn1pjvjdighjp5c69o852cq&dl=0) |
| Point Pattern Synthesis via Irregular Convolution | CGF &amp; SGP 2019 | Geometry Processing · Point Sampling | [Code](https://github.com/phtu-cs/Point-Synthesis) |
| Patch-Based Progressive 3D Point Set Upsampling | CVPR 2019 | Geometry Processing · Point Cloud Upsampling | [Code](https://github.com/yifita/3PU) |
| LOGAN: Unpaired Shape Transform in Latent Overcomplete Space | ACM TOG &amp; SIGGRAPH Asia 2019 | Geometry Processing · Shape Transformation | [Code](https://github.com/kangxue/LOGAN) |
| ETNet: Error Transition Network for Arbitrary Style Transfer | NeurIPS 2019 | Image Generation &amp; Editing · Style Transfer | [Code](https://github.com/zhijieW94/ETNet) |
| Specular-to-Diffuse Translation for Multi-View Reconstruction | ECCV 2018 | 3D Reconstruction · Surface Reconstruction | [Code](https://github.com/wsh312/S2Dnet) |
| Semantic Object Reconstruction via Casual Handheld Scanning | ACM TOG &amp; SIGGRAPH Asia 2018 | 3D Reconstruction · Surface Reconstruction | [Code](https://github.com/wenc13/Semantic-Object-Reconstruction) |
| Predictive and Generative Neural Networks for Object Functionality | ACM TOG &amp; SIGGRAPH 2018 | 3D Scene Understanding · Object Functionality Prediction | [Code](https://github.com/Salingo/PGDNN) |
| P2P-NET: Bidirectional Point Displacement Net for Shape Transform | ACM TOG &amp; SIGGRAPH 2018 | Geometry Processing · Shape Transformation | [Code](https://github.com/kangxue/P2P-NET) |
| Non-Stationary Texture Synthesis by Adversarial Expansion | ACM TOG &amp; SIGGRAPH 2018 | Texture &amp; Material · Texture Synthesis | [Code](https://github.com/jessemelpolio/non-stationary_texture_syn) |
| Global-to-Local Generative Model for 3D Shapes | ACM TOG &amp; SIGGRAPH Asia 2018 | 3D Generation · 3D Shape Generation | [Code](https://github.com/Hao-HUST/G2LGAN) |
| Full 3D Reconstruction of Transparent Objects | ACM TOG &amp; SIGGRAPH 2018 | 3D Reconstruction · Transparent Object Reconstruction | [Dataset](https://github.com/BojianWu/TransRecon) |
| Group Representation of Global Intrinsic Symmetries | CGF &amp; PG 2017 | Geometry Processing · Shape Symmetry | [Code](https://github.com/wanghuiSTDU/Group-Representation-of-Global-Intrinsic-Symmetry) |
| Co-Locating Style-Defining Elements on 3D Shapes | ACM Transactions on Graphics (Presented at SIGGRAPH 2017) | Geometry Processing · Shape Correspondence | [Code](https://github.com/nitinagarwal/style_clustering) |
| Analysis and Controlled Synthesis of Inhomogeneous Textures | CGF &amp; EUROGRAPHICS 2017 | Texture &amp; Material · Texture Synthesis · Texture Analysis | [Code · Texture synthesis](https://github.com/shihuajie/batch_texture_synthesis) · [Code · Progression map](https://github.com/shihuajie/batch_isomap) · [Code · Target refinement](https://github.com/shihuajie/batch_perlin_noise) · [Code · Orientation field](https://github.com/shihuajie/batch_hog) |
| An Adaptive Point Sampler on a Regular Lattice | ACM TOG &amp; SIGGRAPH 2017 | Geometry Processing · Point Sampling | [Code](https://github.com/1iyiwei/bluegrid) |
| Low-Discrepancy Blue Noise Sampling | ACM TOG &amp; SIGGRAPH Asia 2016 | Geometry Processing · Point Sampling | [Code](https://github.com/dcoeurjo/LowDiscBlueNoise) |
| Learning How Objects Function via Co-Analysis of Interactions | ACM TOG &amp; SIGGRAPH 2016 | 3D Scene Understanding · Object Functionality Prediction | [Code](https://github.com/debayan/FAT) |
| 3D Attention-Driven Depth Acquisition for Object Identification | ACM TOG &amp; SIGGRAPH Asia 2016 | 3D Reconstruction · Active Reconstruction | [Code](https://github.com/kevin-kaixu/multi_view_ram) |
| Generalized Cylinder Decomposition | ACM TOG &amp; SIGGRAPH Asia 2015 | Geometry Processing · Shape Decomposition | [Code](https://github.com/Lizrep/GCD) |
| Foldabilizing Furniture | ACM TOG &amp; SIGGRAPH 2015 | Geometry Processing · Shape Transformation | [Code](https://gitlab.com/Howardhhli/foldabilizer) |
| Quality-Driven Poisson-Guided Autoscanning | ACM TOG &amp; SIGGRAPH Asia 2014 | 3D Reconstruction · Autonomous Scanning · Active Reconstruction | [Code](https://github.com/sunwaylive/quality-driven-poisson-guided-autoscanning) |
| “Mind the Gap”: Tele-Registration for Structure-Driven Image Completion | ACM TOG &amp; SIGGRAPH Asia 2013 | Image Generation &amp; Editing · Image Completion | [Code](https://github.com/kangxue/Tele-Registration) |
| L1-Medial Skeleton of Point Cloud | ACM TOG &amp; SIGGRAPH 2013 | Geometry Processing · Skeleton Extraction | [Code](https://github.com/facontidavide/PointCloudProcessing) |
| Consolidation of Unorganized Point Clouds for Surface Reconstruction | ACM TOG &amp; SIGGRAPH Asia 2009 | 3D Reconstruction · Surface Reconstruction | [Code](https://github.com/jinseokbae/WLOP-based-PointCloudDenoiser) |

## Posts

| Title | Summary | Author | Tags |
| --- | --- | --- | --- |
| [\[指引\]如何通过GitHub组织参与VCC的集体学术生活](https://vcc-szu.github.io/#post/1) | 了解如何加入 VCC GitHub 组织、转移项目，以及申请项目置顶。 | [mchhui](https://github.com/mchhui) | 指引 · GitHub |
