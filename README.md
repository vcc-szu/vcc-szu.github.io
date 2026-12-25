<!-- Generated from README_HANDCRAFT.md. Do not edit directly. -->
# VCC Awesome

https://vcc-szu.github.io/

Data: data/ (single source). UI: src/. Assets: public/assets/. Scripts: scripts/.

Run npm ci then npm run dev. Build: npm run build.

Maintain research papers in `data/vcc_research_db.csv`. Keep existing IDs stable and use a four-digit meeting or publication year. Put preview images in `public/assets/` and enter paths relative to `public/`. Separate multiple images or links with semicolons. Awesome includes papers with a code or dataset link and uses the first image. README tables show that preview, the abbreviated venue and year, and Paper, Code, Dataset, and Demo links when present. Shortcut, Awesome, the README and RSS all use the same CSV.

Source repository: https://github.com/vcc-szu/vcc-szu.github.io

## Maintain Posts
Edit data/posts.json to select organization discussion URLs in display order. GitHub Actions synchronizes public discussion summaries at deployment and daily. Locally run node scripts/sync-posts.mjs with gh authenticated before npm run dev. Discussion content remains on GitHub.

Each posts.json entry supports tags: an array of text labels, e.g. ["Guide", "GitHub"]. Tags are collected automatically for Posts filters; multiple selected tags must all match. Search includes title, full text, author and tags.

Posts may define an optional summary string in data/posts.json. Cards show only this editorial summary; missing or empty summaries render no preview.

Run `node scripts/sync-posts.mjs` then `node scripts/generate-readme.mjs` to refresh the tables locally. Edit README_HANDCRAFT.md for README prose and layout. README.md is generated; do not edit it directly.

## Awesome

### Computer Graphics

<table width="100%">
<thead>
<tr>
<th width="28%" align="center">Preview</th>
<th width="41%" align="left">Title</th>
<th width="16%" align="center">Publication</th>
<th width="15%" align="center">Links</th>
</tr>
</thead>
<tbody>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/7272e466-4577-5368-95a2-dfa516fc4465-0.jpg" width="180" alt="StrokeFusion: Vector Sketch Generation via Joint Stroke-UDF Encoding and Latent Sequence Diffusion"></td>
<td width="41%" align="left">StrokeFusion: Vector Sketch Generation via Joint Stroke-UDF Encoding and Latent Sequence Diffusion</td>
<td width="16%" align="center">AAAI 2026</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2503.23752">Paper</a><br><a href="https://github.com/doudin404/StrokeFusion">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/386567e3-d0cf-5b8e-9a09-cc8cea24b2eb-0.jpg" width="180" alt="SketchFlow: Zero-Shot Vector Sketch Generation via GMM Prior Flow in CLIP Latent Space"></td>
<td width="41%" align="left">SketchFlow: Zero-Shot Vector Sketch Generation via GMM Prior Flow in CLIP Latent Space</td>
<td width="16%" align="center">SIGGRAPH Asia 2026</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3829340.3842307">Paper</a><br><a href="https://github.com/doudin404/SketchFlow">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/b0714a8a-b3de-5532-8406-776e2bf9daa2-0.jpg" width="180" alt="Segmenting Geometric Textures of 3D Meshes"></td>
<td width="41%" align="left">Segmenting Geometric Textures of 3D Meshes</td>
<td width="16%" align="center">PG 2026</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2611.08897">Paper</a><br><a href="https://github.com/ALingll/GTSeg">Code</a><br><a href="https://drive.google.com/file/d/1L4NYpjHaxBbNGCjAfcnmF4GNFnVwu0RM/view?usp=sharing">Dataset</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/5998f235-a272-5aed-8004-e48af5ae5e95-0.jpg" width="180" alt="NILE: Nested Interleaving of Low-Dimensional Elements"></td>
<td width="41%" align="left">NILE: Nested Interleaving of Low-Dimensional Elements</td>
<td width="16%" align="center">ACM TOG 2026</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3811283">Paper</a><br><a href="https://github.com/abdallagafar/nile">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/f5c0f442-6922-5896-8b4d-8145a8c66732-0.jpg" width="180" alt="EnvSocial-Diff: A Diffusion-Based Crowd Simulation Model with Environmental Conditioning and Individual-Group Interaction"></td>
<td width="41%" align="left">EnvSocial-Diff: A Diffusion-Based Crowd Simulation Model with Environmental Conditioning and Individual-Group Interaction</td>
<td width="16%" align="center">ICLR 2026</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2603.23874">Paper</a><br><a href="https://github.com/zqyq/EnvSocial-Diff">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/f3b1e91b-ea39-5a0a-9852-a74b2aa10ee0-0.jpg" width="180" alt="EmoStyle: Emotion-Driven Image Stylization"></td>
<td width="41%" align="left">EmoStyle: Emotion-Driven Image Stylization</td>
<td width="16%" align="center">CVPR 2026</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2512.05478">Paper</a><br><a href="https://github.com/JingyuanYY/EmoStyle">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/5aa43752-b7ce-5ed8-9f11-eae784c4e4db-0.jpg" width="180" alt="CRAB: Cuboid-based Representation for As-built BIM from Point Clouds"></td>
<td width="41%" align="left">CRAB: Cuboid-based Representation for As-built BIM from Point Clouds</td>
<td width="16%" align="center">SIGGRAPH Asia 2026</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3829340.3842245">Paper</a><br><a href="https://huggingface.co/datasets/congyuxiaoyoudao/CrabSet">Dataset</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/ab725327-b57b-5d42-b5e1-6abedd89b13a-0.jpg" width="180" alt="Augmented Radiance Field: A General Framework for Enhanced Gaussian Splatting"></td>
<td width="41%" align="left">Augmented Radiance Field: A General Framework for Enhanced Gaussian Splatting</td>
<td width="16%" align="center">ICLR 2026</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2602.19916">Paper</a><br><a href="https://github.com/XiaoXinyyx/AuGS_Code">Code</a><br><a href="https://www.youtube.com/watch?v=i0z41Vnc6Ys">Demo</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/397c061d-da9d-5511-8593-b30434f6169e-0.jpg" width="180" alt="Abstraction in Style: Image Style Transfer Beyond Texture and Color"></td>
<td width="41%" align="left">Abstraction in Style: Image Style Transfer Beyond Texture and Color</td>
<td width="16%" align="center">SIGGRAPH 2026</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3799902.3811082">Paper</a><br><a href="https://github.com/SCII-HKUST/abstraction-in-style">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/ed5100b9-6dd5-5dbd-8598-dc0382356eb7-0.jpg" width="180" alt="StructLayoutFormer: Conditional Structured Layout Generation via Structure Serialization and Disentanglement"></td>
<td width="41%" align="left">StructLayoutFormer: Conditional Structured Layout Generation via Structure Serialization and Disentanglement</td>
<td width="16%" align="center">IEEE TVCG 2025</td>
<td width="15%" align="center"><a href="https://doi.org/10.1109/TVCG.2025.3574311">Paper</a><br><a href="https://github.com/Teagrus/StructLayoutFormer">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/982fbc06-a545-5e6f-8dff-32ff978242de-0.jpg" width="180" alt="HoLa: B-Rep Generation Using a Holistic Latent Representation"></td>
<td width="41%" align="left">HoLa: B-Rep Generation Using a Holistic Latent Representation</td>
<td width="16%" align="center">ACM TOG 2025</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3730842">Paper</a><br><a href="https://github.com/yilinliu77/HoLa-Brep">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/6f5d9a4e-9d74-5495-9011-bb26b4bb7426-0.jpg" width="180" alt="EmoEdit: Evoking Emotions through Image Manipulation"></td>
<td width="41%" align="left">EmoEdit: Evoking Emotions through Image Manipulation</td>
<td width="16%" align="center">CVPR 2025</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2405.12661">Paper</a><br><a href="https://github.com/JingyuanYY/EmoEdit">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/31b9f1ea-0876-556b-84fa-6c577ecd2873-0.jpg" width="180" alt="CLR-Wire: Towards Continuous Latent Representations for 3D Curve Wireframe Generation"></td>
<td width="41%" align="left">CLR-Wire: Towards Continuous Latent Representations for 3D Curve Wireframe Generation</td>
<td width="16%" align="center">SIGGRAPH 2025</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3721238.3730638">Paper</a><br><a href="https://github.com/qixuema/CLR-Wire">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/0e5d00c9-f44f-5a1b-a135-15b11eaad183-0.jpg" width="180" alt="Attention Distillation: A Unified Approach to Visual Characteristics Transfer"></td>
<td width="41%" align="left">Attention Distillation: A Unified Approach to Visual Characteristics Transfer</td>
<td width="16%" align="center">CVPR 2025</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2502.20235">Paper</a><br><a href="https://github.com/xugao97/AttentionDistillation">Code</a><br><a href="https://www.youtube.com/watch?v=BYWhbgU4oHA">Demo</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/1d9b7573-6db0-55ee-8a6e-85b309b3ba2a-0.jpg" width="180" alt="Split-and-Fit: Learning B-Reps via Structure-Aware Voronoi Partitioning"></td>
<td width="41%" align="left">Split-and-Fit: Learning B-Reps via Structure-Aware Voronoi Partitioning</td>
<td width="16%" align="center">ACM TOG 2024</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2406.05261">Paper</a><br><a href="https://github.com/yilinliu77/NVDNet">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/207d6dae-60a8-51f7-9373-2ce9c8a00ad7-0.jpg" width="180" alt="Point-StyleGAN: Multi-Scale Point Cloud Synthesis with Style Modulation"></td>
<td width="41%" align="left">Point-StyleGAN: Multi-Scale Point Cloud Synthesis with Style Modulation</td>
<td width="16%" align="center">CAGD 2024</td>
<td width="15%" align="center"><a href="https://doi.org/10.1016/j.cagd.2024.102309">Paper</a><br><a href="https://github.com/xuchengvcc/PointStyleGAN">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/72de798a-42a8-5720-b143-03559de2bccb-0.jpg" width="180" alt="MATTopo: Topology-Preserving Medial Axis Transform with Restricted Power Diagram"></td>
<td width="41%" align="left">MATTopo: Topology-Preserving Medial Axis Transform with Restricted Power Diagram</td>
<td width="16%" align="center">ACM TOG 2024</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3687763">Paper</a><br><a href="https://github.com/ningnawang/MATTopo">Code</a><br><a href="https://www.youtube.com/watch?v=8AxJYVtU0SA">Demo</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/0c1beb10-eac8-5117-8dea-da8705e8c8b3-0.jpg" width="180" alt="LGTM: Local-to-Global Text-Driven Human Motion Diffusion Models"></td>
<td width="41%" align="left">LGTM: Local-to-Global Text-Driven Human Motion Diffusion Models</td>
<td width="16%" align="center">SIGGRAPH 2024</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3641519.3657422">Paper</a><br><a href="https://github.com/L-Sun/LGTM">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/a27a2735-1db4-5791-9cc3-5972696827d6-0.jpg" width="180" alt="InterFusion: Text-Driven Generation of 3D Human-Object Interaction"></td>
<td width="41%" align="left">InterFusion: Text-Driven Generation of 3D Human-Object Interaction</td>
<td width="16%" align="center">ECCV 2024</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2403.15612">Paper</a><br><a href="https://github.com/sisidai/InterFusion">Code</a><br><a href="https://sisidai.github.io/InterFusion/">Demo</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/a6c37170-9adc-5a33-8791-d8e9e2949722-0.jpg" width="180" alt="Generating Non-Stationary Textures Using Self-Rectification"></td>
<td width="41%" align="left">Generating Non-Stationary Textures Using Self-Rectification</td>
<td width="16%" align="center">CVPR 2024</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2401.02847">Paper</a><br><a href="https://github.com/xiaorongjun000/Self-Rectification">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/2469549e-a4a0-5969-8379-8d3fa11ae8fc-0.jpg" width="180" alt="Generating 3D House Wireframes with Semantics"></td>
<td width="41%" align="left">Generating 3D House Wireframes with Semantics</td>
<td width="16%" align="center">ECCV 2024</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2407.12267">Paper</a><br><a href="https://github.com/3d-house-wireframe/3dwire">Code</a><br><a href="https://drive.google.com/drive/folders/1omp0mBoR8Z4jdHGM4V3699qO59fHfGhm?usp=sharing">Dataset</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/46ab7d22-513d-51f7-aa4a-b29629b487a4-0.jpg" width="180" alt="Deformable One-Shot Face Stylization via DINO Semantic Guidance"></td>
<td width="41%" align="left">Deformable One-Shot Face Stylization via DINO Semantic Guidance</td>
<td width="16%" align="center">CVPR 2024</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2403.00459">Paper</a><br><a href="https://github.com/zichongc/DoesFS">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/03f1be7d-d33f-558a-8de2-66330a0b5241-0.jpg" width="180" alt="TwinTex: Geometry-Aware Texture Generation for Abstracted 3D Architectural Models"></td>
<td width="41%" align="left">TwinTex: Geometry-Aware Texture Generation for Abstracted 3D Architectural Models</td>
<td width="16%" align="center">ACM TOG 2023</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3618328">Paper</a><br><a href="https://github.com/Ligo04/TwinTex">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/d171fad8-f510-57db-afac-bf8ee476c52b-0.jpg" width="180" alt="Neural Texture Synthesis with Guided Correspondence"></td>
<td width="41%" align="left">Neural Texture Synthesis with Guided Correspondence</td>
<td width="16%" align="center">CVPR 2023</td>
<td width="15%" align="center"><a href="https://openaccess.thecvf.com/content/CVPR2023/papers/Zhou_Neural_Texture_Synthesis_With_Guided_Correspondence_CVPR_2023_paper.pdf">Paper</a><br><a href="https://github.com/EliotChenKJ/Guided-Correspondence-Loss">Code</a><br><a href="https://www.youtube.com/watch?v=njB_O08IVCk">Demo</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/2876e2d4-e55f-56cb-b04d-f38231bf4e42-0.jpg" width="180" alt="ARO-Net: Learning Implicit Fields from Anchored Radial Observations"></td>
<td width="41%" align="left">ARO-Net: Learning Implicit Fields from Anchored Radial Observations</td>
<td width="16%" align="center">CVPR 2023</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2212.10275">Paper</a><br><a href="https://github.com/yizhiwang96/ARO-Net">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/d00f381d-7982-5f71-8d60-8b405c676380-0.jpg" width="180" alt="Shape Completion with Points in the Shadow"></td>
<td width="41%" align="left">Shape Completion with Points in the Shadow</td>
<td width="16%" align="center">SIGGRAPH Asia 2022</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3550469.3555389">Paper</a><br><a href="https://github.com/zhangbowen-wx/Shape-Completion-with-Points-in-the-Shadow">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/d4bd5087-88e4-5a73-bcde-2668c639cf0c-0.jpg" width="180" alt="Photo-to-Shape Material Transfer for Diverse Structures"></td>
<td width="41%" align="left">Photo-to-Shape Material Transfer for Diverse Structures</td>
<td width="16%" align="center">ACM TOG 2022</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3528223.3530088">Paper</a><br><a href="https://github.com/XiangyuSu611/TMT">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/05b09c4c-a3c4-52b4-bce6-7aaec115c733-0.jpg" width="180" alt="Hierarchical Layout Blending with Recursive Optimal Correspondence"></td>
<td width="41%" align="left">Hierarchical Layout Blending with Recursive Optimal Correspondence</td>
<td width="16%" align="center">ACM TOG 2022</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3550454.3555446">Paper</a><br><a href="https://github.com/lyf7115/LayoutBlending">Code</a><br><a href="https://www.youtube.com/watch?v=k5i-v5p926w">Demo</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/d332e7f3-b105-5fe2-8b90-e40c5bbab64a-0.jpg" width="180" alt="UprightRL: Upright Orientation Estimation of 3D Shapes via Reinforcement Learning"></td>
<td width="41%" align="left">UprightRL: Upright Orientation Estimation of 3D Shapes via Reinforcement Learning</td>
<td width="16%" align="center">CGF 2021</td>
<td width="15%" align="center"><a href="https://doi.org/10.1111/cgf.14419">Paper</a><br><a href="https://github.com/RunningChen/UprightRL">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/8680fe82-4df3-58e5-9722-126cc6f86db7-0.jpg" width="180" alt="TreePartNet: Neural Decomposition of Point Clouds for 3D Tree Reconstruction"></td>
<td width="41%" align="left">TreePartNet: Neural Decomposition of Point Clouds for 3D Tree Reconstruction</td>
<td width="16%" align="center">ACM TOG 2021</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3478513.3480486">Paper</a><br><a href="https://github.com/marktube/TreePartNet">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/f3cd735d-cc13-51c7-853e-4453389544c3-0.jpg" width="180" alt="Inverse Procedural Modeling of Branching Structures by Inferring L-Systems"></td>
<td width="41%" align="left">Inverse Procedural Modeling of Branching Structures by Inferring L-Systems</td>
<td width="16%" align="center">ACM TOG 2020</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3394105">Paper</a><br><a href="https://github.com/jianweiguo/IPML2d">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/2515ca56-be19-5da1-b5f2-ac8a244c2003-0.jpg" width="180" alt="Graph2Plan: Learning Floorplan Generation from Layout Graphs"></td>
<td width="41%" align="left">Graph2Plan: Learning Floorplan Generation from Layout Graphs</td>
<td width="16%" align="center">ACM TOG 2020</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3386569.3392391">Paper</a><br><a href="https://github.com/HanHan55/Graph2plan">Code</a><br><a href="https://www.youtube.com/watch?v=GUasDAFTY8E">Demo</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/547b7507-ece7-5d6f-99f5-e67ba96828a8-0.jpg" width="180" alt="Differentiable Refraction-Tracing for Mesh Reconstruction of Transparent Objects"></td>
<td width="41%" align="left">Differentiable Refraction-Tracing for Mesh Reconstruction of Transparent Objects</td>
<td width="16%" align="center">ACM TOG 2020</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3414685.3417815">Paper</a><br><a href="https://github.com/lvjiahui/DRT">Code</a><br><a href="https://github.com/lvjiahui/DRT/tree/master/data">Dataset</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/1b0f31a1-8eee-5970-b0f9-edfb36faeb2b-0.jpg" width="180" alt="SAGNet: Structure-Aware Generative Network for 3D-Shape Modeling"></td>
<td width="41%" align="left">SAGNet: Structure-Aware Generative Network for 3D-Shape Modeling</td>
<td width="16%" align="center">ACM TOG 2019</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3306346.3322956">Paper</a><br><a href="https://github.com/zhijieW94/SAGNet">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/d94ca5d3-5c79-539b-ac5e-f6aacfd7ae78-0.jpg" width="180" alt="RPM-Net: Recurrent Prediction of Motion and Parts from Point Cloud"></td>
<td width="41%" align="left">RPM-Net: Recurrent Prediction of Motion and Parts from Point Cloud</td>
<td width="16%" align="center">ACM TOG 2019</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3355089.3356573">Paper</a><br><a href="https://github.com/Salingo/RPM-Net">Code</a><br><a href="https://www.dropbox.com/scl/fi/fbtky0skzy2er77b0bbs3/RPM-Net_data.zip?rlkey=3odn1pjvjdighjp5c69o852cq&amp;dl=0">Dataset</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/7b00f880-6878-5443-bfde-21efd831259c-0.jpg" width="180" alt="Point Pattern Synthesis via Irregular Convolution"></td>
<td width="41%" align="left">Point Pattern Synthesis via Irregular Convolution</td>
<td width="16%" align="center">CGF 2019</td>
<td width="15%" align="center"><a href="https://doi.org/10.1111/cgf.13793">Paper</a><br><a href="https://github.com/phtu-cs/Point-Synthesis">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/c6591dc3-c6a5-59e4-9057-5e509a497b37-0.jpg" width="180" alt="Patch-Based Progressive 3D Point Set Upsampling"></td>
<td width="41%" align="left">Patch-Based Progressive 3D Point Set Upsampling</td>
<td width="16%" align="center">CVPR 2019</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/1811.11286">Paper</a><br><a href="https://github.com/yifita/3PU">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/0d7bb6bb-41ca-5bac-bf09-2375298fc7f7-0.jpg" width="180" alt="LOGAN: Unpaired Shape Transform in Latent Overcomplete Space"></td>
<td width="41%" align="left">LOGAN: Unpaired Shape Transform in Latent Overcomplete Space</td>
<td width="16%" align="center">ACM TOG 2019</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3355089.3356494">Paper</a><br><a href="https://github.com/kangxue/LOGAN">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/2f91205a-c731-50f0-bfec-149db81572ea-0.jpg" width="180" alt="ETNet: Error Transition Network for Arbitrary Style Transfer"></td>
<td width="41%" align="left">ETNet: Error Transition Network for Arbitrary Style Transfer</td>
<td width="16%" align="center">NeurIPS 2019</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/1910.12056">Paper</a><br><a href="https://github.com/zhijieW94/ETNet">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/9f126677-b2e6-514a-8b2d-54f5212365a9-0.jpg" width="180" alt="Predictive and Generative Neural Networks for Object Functionality"></td>
<td width="41%" align="left">Predictive and Generative Neural Networks for Object Functionality</td>
<td width="16%" align="center">ACM TOG 2018</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3197517.3201287">Paper</a><br><a href="https://github.com/Salingo/PGDNN">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/ae492fdb-6154-559b-a518-c71ee5250bfe-0.jpg" width="180" alt="P2P-NET: Bidirectional Point Displacement Net for Shape Transform"></td>
<td width="41%" align="left">P2P-NET: Bidirectional Point Displacement Net for Shape Transform</td>
<td width="16%" align="center">ACM TOG 2018</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/1803.09263">Paper</a><br><a href="https://github.com/kangxue/P2P-NET">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/90d8b5bd-c1c4-5844-b269-de1aed52523d-0.jpg" width="180" alt="Non-Stationary Texture Synthesis by Adversarial Expansion"></td>
<td width="41%" align="left">Non-Stationary Texture Synthesis by Adversarial Expansion</td>
<td width="16%" align="center">ACM TOG 2018</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/1805.04487">Paper</a><br><a href="https://github.com/jessemelpolio/non-stationary_texture_syn">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/71f93a01-8454-5bee-b073-126b7b66dcbe-0.jpg" width="180" alt="Global-to-Local Generative Model for 3D Shapes"></td>
<td width="41%" align="left">Global-to-Local Generative Model for 3D Shapes</td>
<td width="16%" align="center">ACM TOG 2018</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3272127.3275025">Paper</a><br><a href="https://github.com/Hao-HUST/G2LGAN">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/decfa3e0-8d66-5260-9c8f-9587f35aa5e5-0.jpg" width="180" alt="Full 3D Reconstruction of Transparent Objects"></td>
<td width="41%" align="left">Full 3D Reconstruction of Transparent Objects</td>
<td width="16%" align="center">ACM TOG 2018</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3197517.3201286">Paper</a><br><a href="https://github.com/BojianWu/TransRecon">Dataset</a><br><a href="https://www.youtube.com/watch?v=eZAcoM03-kA">Demo</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/e6ddfdbc-c732-57eb-91e2-02f3621b8c32-0.jpg" width="180" alt="Group Representation of Global Intrinsic Symmetries"></td>
<td width="41%" align="left">Group Representation of Global Intrinsic Symmetries</td>
<td width="16%" align="center">CGF 2017</td>
<td width="15%" align="center"><a href="https://doi.org/10.1111/cgf.13271">Paper</a><br><a href="https://github.com/wanghuiSTDU/Group-Representation-of-Global-Intrinsic-Symmetry">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/bfa6f835-47a1-5f89-a87d-3c3887d90613-0.jpg" width="180" alt="Co-Locating Style-Defining Elements on 3D Shapes"></td>
<td width="41%" align="left">Co-Locating Style-Defining Elements on 3D Shapes</td>
<td width="16%" align="center">ACM TOG 2017</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3092817">Paper</a><br><a href="https://github.com/nitinagarwal/style_clustering">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/63a193b8-f531-5c59-924f-0d83c8d3e19c-0.jpg" width="180" alt="Analysis and Controlled Synthesis of Inhomogeneous Textures"></td>
<td width="41%" align="left">Analysis and Controlled Synthesis of Inhomogeneous Textures</td>
<td width="16%" align="center">CGF 2017</td>
<td width="15%" align="center"><a href="https://doi.org/10.1111/cgf.13119">Paper</a><br><a href="https://github.com/shihuajie/batch_texture_synthesis">Code · batch texture synthesis</a><br><a href="https://github.com/shihuajie/batch_isomap">Code · batch isomap</a><br><a href="https://github.com/shihuajie/batch_perlin_noise">Code · batch perlin noise</a><br><a href="https://github.com/shihuajie/batch_hog">Code · batch hog</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/a33a2f33-1b78-5417-b6aa-056206960edf-0.jpg" width="180" alt="An Adaptive Point Sampler on a Regular Lattice"></td>
<td width="41%" align="left">An Adaptive Point Sampler on a Regular Lattice</td>
<td width="16%" align="center">ACM TOG 2017</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3072959.3073588">Paper</a><br><a href="https://github.com/1iyiwei/bluegrid">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/6c1fadc0-7269-5a1d-8103-1c9b9d03a2d3-0.jpg" width="180" alt="Low-Discrepancy Blue Noise Sampling"></td>
<td width="41%" align="left">Low-Discrepancy Blue Noise Sampling</td>
<td width="16%" align="center">ACM TOG 2016</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/2980179.2980218">Paper</a><br><a href="https://github.com/dcoeurjo/LowDiscBlueNoise">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/9e27329c-d8d3-5d5e-9c92-92d42ba0056a-0.jpg" width="180" alt="Learning How Objects Function via Co-Analysis of Interactions"></td>
<td width="41%" align="left">Learning How Objects Function via Co-Analysis of Interactions</td>
<td width="16%" align="center">ACM TOG 2016</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/2897824.2925870">Paper</a><br><a href="https://github.com/debayan/FAT">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/7b3c7d0f-7d51-50e8-af26-16dc4f1552bd-0.jpg" width="180" alt="Generalized Cylinder Decomposition"></td>
<td width="41%" align="left">Generalized Cylinder Decomposition</td>
<td width="16%" align="center">ACM TOG 2015</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/2816795.2818074">Paper</a><br><a href="https://github.com/Lizrep/GCD">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/e6377a65-e63f-5ea7-b7de-9e79477334a9-0.jpg" width="180" alt="Foldabilizing Furniture"></td>
<td width="41%" align="left">Foldabilizing Furniture</td>
<td width="16%" align="center">ACM TOG 2015</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/2766912">Paper</a><br><a href="https://gitlab.com/Howardhhli/foldabilizer">Code</a><br><a href="https://www.youtube.com/watch?v=95dtci3g08s">Demo</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/28e5e09e-b388-5057-a30d-dcfbef76cf56-0.jpg" width="180" alt="“Mind the Gap”: Tele-Registration for Structure-Driven Image Completion"></td>
<td width="41%" align="left">“Mind the Gap”: Tele-Registration for Structure-Driven Image Completion</td>
<td width="16%" align="center">ACM TOG 2013</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/2508363.2508373">Paper</a><br><a href="https://github.com/kangxue/Tele-Registration">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/965fa848-ab6e-507f-a38b-16524fcf8c39-0.jpg" width="180" alt="L1-Medial Skeleton of Point Cloud"></td>
<td width="41%" align="left">L1-Medial Skeleton of Point Cloud</td>
<td width="16%" align="center">ACM TOG 2013</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/2461912.2461913">Paper</a><br><a href="https://github.com/facontidavide/PointCloudProcessing">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/dc36a8f2-2093-5ce1-ad5a-0086f7eac7fa-0.jpg" width="180" alt="Consolidation of Unorganized Point Clouds for Surface Reconstruction"></td>
<td width="41%" align="left">Consolidation of Unorganized Point Clouds for Surface Reconstruction</td>
<td width="16%" align="center">ACM TOG 2009</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/1618452.1618522">Paper</a><br><a href="https://github.com/jinseokbae/WLOP-based-PointCloudDenoiser">Code</a></td>
</tr>
</tbody>
</table>

### Computer Vision

<table width="100%">
<thead>
<tr>
<th width="28%" align="center">Preview</th>
<th width="41%" align="left">Title</th>
<th width="16%" align="center">Publication</th>
<th width="15%" align="center">Links</th>
</tr>
</thead>
<tbody>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/dc185460-2389-591d-840c-c2392fd44d80-0.jpg" width="180" alt="Zero-Shot 3D Question Answering via Hierarchical View-to-Token Transportation"></td>
<td width="41%" align="left">Zero-Shot 3D Question Answering via Hierarchical View-to-Token Transportation</td>
<td width="16%" align="center">ICML 2026</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2606.03100">Paper</a><br><a href="https://github.com/alivecat05/KeyVT">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/acc4f485-e9a5-52ae-83ce-6811ec8a4354-0.jpg" width="180" alt="SynMVCrowd: A Large Synthetic Benchmark for Multi-View Crowd Counting and Localization"></td>
<td width="41%" align="left">SynMVCrowd: A Large Synthetic Benchmark for Multi-View Crowd Counting and Localization</td>
<td width="16%" align="center">IJCV 2026</td>
<td width="15%" align="center"><a href="https://doi.org/10.1007/s11263-026-02778-3">Paper</a><br><a href="https://github.com/zqyq/SynMVCrowd">Code</a><br><a href="https://github.com/zqyq/SynMVCrowd#dataset-download">Dataset</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/6f77d436-dfad-57fe-8b34-8b326ab3f965-0.jpg" width="180" alt="PointLLM-R: Enhancing 3D Point Cloud Reasoning via Chain-of-Thought"></td>
<td width="41%" align="left">PointLLM-R: Enhancing 3D Point Cloud Reasoning via Chain-of-Thought</td>
<td width="16%" align="center">SIGGRAPH 2026</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3799902.3811081">Paper</a><br><a href="https://github.com/Xqle/PointLLM-R">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/3b90b08b-fc7c-55be-8f8a-79a7ef56e93d-0.jpg" width="180" alt="OBBSeg: Irregular Lesion Segmentation under Oriented Bounding Box Annotations"></td>
<td width="41%" align="left">OBBSeg: Irregular Lesion Segmentation under Oriented Bounding Box Annotations</td>
<td width="16%" align="center">ECCV 2026</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2607.06007">Paper</a><br><a href="https://github.com/StarLxc3/OBBSeg">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/91b0fc36-fd12-5f89-9991-c6da24ed649b-0.jpg" width="180" alt="Multi-view Optimal Transport for Multi-view Crowd Localization and Tracking"></td>
<td width="41%" align="left">Multi-view Optimal Transport for Multi-view Crowd Localization and Tracking</td>
<td width="16%" align="center">IJCV 2026</td>
<td width="15%" align="center"><a href="https://doi.org/10.1007/s11263-026-03093-7">Paper</a><br><a href="https://github.com/zqyq/MVOT-Track">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/ad27689c-2763-55ba-864c-d5c2510cab47-0.jpg" width="180" alt="Multi-view Crowd Tracking Transformer with View-Ground Interactions Under Large Real-World Scenes"></td>
<td width="41%" align="left">Multi-view Crowd Tracking Transformer with View-Ground Interactions Under Large Real-World Scenes</td>
<td width="16%" align="center">CVPR 2026</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2604.19318">Paper</a><br><a href="https://github.com/zqyq/MVTrackTrans">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/573ba555-2de7-59f3-b790-64f1a2f208a3-0.jpg" width="180" alt="EmoStory: Emotion-Aware Story Generation"></td>
<td width="41%" align="left">EmoStory: Emotion-Aware Story Generation</td>
<td width="16%" align="center">ICME 2026</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2603.10349">Paper</a><br><a href="https://github.com/JingyuanYY/EmoStory">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/13b6e077-c703-5c95-a9d9-b2fa56a4697f-0.jpg" width="180" alt="EmoCtrl: Controllable Emotional Image Content Generation"></td>
<td width="41%" align="left">EmoCtrl: Controllable Emotional Image Content Generation</td>
<td width="16%" align="center">ACM MM 2026</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2512.22437">Paper</a><br><a href="https://github.com/JingyuanYY/EmoCtrl">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/4fca0a0e-00d8-542d-bc2f-f87a64bcd669-0.jpg" width="180" alt="Cycle-Consistent Tuning for Layered Image Decomposition"></td>
<td width="41%" align="left">Cycle-Consistent Tuning for Layered Image Decomposition</td>
<td width="16%" align="center">CVPR 2026</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2602.20989">Paper</a><br><a href="https://github.com/edward3862/ImgDecom">Code</a><br><a href="https://vcc.tech/research/2026/ImgDecom">Demo</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/ac09f1c4-f620-5b78-800a-37e4bb941b25-0.jpg" width="180" alt="View Transformation Robustness for Multi-View 3D Object Reconstruction with Reconstruction Error-Guided View Selection"></td>
<td width="41%" align="left">View Transformation Robustness for Multi-View 3D Object Reconstruction with Reconstruction Error-Guided View Selection</td>
<td width="16%" align="center">AAAI 2025</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2412.11428">Paper</a><br><a href="https://github.com/zqyq/VTR">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/30d6cbd1-2514-5f7d-bb86-143378fd0066-0.jpg" width="180" alt="Multi-View People Detection in Large Scenes via Supervised View-Wise Contribution Weighting"></td>
<td width="41%" align="left">Multi-View People Detection in Large Scenes via Supervised View-Wise Contribution Weighting</td>
<td width="16%" align="center">AAAI 2024</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2405.19943">Paper</a><br><a href="https://github.com/zqyq/Multi-view-People-Detection-in-Large-Scenes-via-Supervised-View-wise-Contribution-Weighting">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/fdaed1a3-fe1e-5c4b-a2dd-751bafd684db-0.jpg" width="180" alt="Mahalanobis Distance-Based Multi-View Optimal Transport for Multi-View Crowd Localization"></td>
<td width="41%" align="left">Mahalanobis Distance-Based Multi-View Optimal Transport for Multi-View Crowd Localization</td>
<td width="16%" align="center">ECCV 2024</td>
<td width="15%" align="center"><a href="https://doi.org/10.1007/978-3-031-73235-5_2">Paper</a><br><a href="https://github.com/zqyq/Mahalanobis-Distance-based-Multi-view-Optimal-Transport-for-Multi-view-Crowd-Localization">Code</a><br><a href="https://www.youtube.com/watch?v=MTfmaPkMDGY">Demo</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/91ed7aa3-4e91-586e-9fab-12b53bc814a8-0.jpg" width="180" alt="FRI-Net: Floorplan Reconstruction via Room-Wise Implicit Representation"></td>
<td width="41%" align="left">FRI-Net: Floorplan Reconstruction via Room-Wise Implicit Representation</td>
<td width="16%" align="center">ECCV 2024</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2407.10687">Paper</a><br><a href="https://github.com/Daisy-1227/FRI-Net">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/eac33d6f-1596-5093-9d5b-d13208566840-0.jpg" width="180" alt="EmoGen: Emotional Image Content Generation with Text-to-Image Diffusion Models"></td>
<td width="41%" align="left">EmoGen: Emotional Image Content Generation with Text-to-Image Diffusion Models</td>
<td width="16%" align="center">CVPR 2024</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2401.04608">Paper</a><br><a href="https://github.com/JingyuanYY/EmoGen">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/7e3ba415-0ec9-5864-8156-cd29168d6b74-0.jpg" width="180" alt="Adapt PointFormer: 3D Point Cloud Analysis via Adapting 2D Visual Transformers"></td>
<td width="41%" align="left">Adapt PointFormer: 3D Point Cloud Analysis via Adapting 2D Visual Transformers</td>
<td width="16%" align="center">ECAI 2024</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2407.13200">Paper</a><br><a href="https://github.com/Dali936/APF">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/c8c6b8f0-be43-53d6-af17-2a02509c8248-0.jpg" width="180" alt="UrbanBIS: A Large-Scale Benchmark for Fine-Grained Urban Building Instance Segmentation"></td>
<td width="41%" align="left">UrbanBIS: A Large-Scale Benchmark for Fine-Grained Urban Building Instance Segmentation</td>
<td width="16%" align="center">SIGGRAPH 2023</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3588432.3591508">Paper</a><br><a href="https://github.com/fullcyxuc/B-Seg">Code</a><br><a href="https://vcc.tech/UrbanBIS">Dataset</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/1ec4f117-1c3b-5159-b37f-54eaaed2c98f-0.jpg" width="180" alt="Semi-Weakly Supervised Object Kinematic Motion Prediction"></td>
<td width="41%" align="left">Semi-Weakly Supervised Object Kinematic Motion Prediction</td>
<td width="16%" align="center">CVPR 2023</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2303.17774">Paper</a><br><a href="https://github.com/GengxinLiu/SWMP">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/c9ee126d-e5d0-59de-8bfd-e68a198c362c-0.jpg" width="180" alt="EmoSet: A Large-Scale Visual Emotion Dataset with Rich Attributes"></td>
<td width="41%" align="left">EmoSet: A Large-Scale Visual Emotion Dataset with Rich Attributes</td>
<td width="16%" align="center">ICCV 2023</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2307.07961">Paper</a><br><a href="https://github.com/JingyuanYY/EmoSet">Code</a><br><a href="https://vcc.tech/EmoSet">Dataset</a><br><a href="https://vcc.tech/EmoSet">Demo</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/38e0c46b-0f73-5ae4-a475-bcf70106f1f7-0.jpg" width="180" alt="Active Self-Training for Weakly Supervised 3D Scene Semantic Segmentation"></td>
<td width="41%" align="left">Active Self-Training for Weakly Supervised 3D Scene Semantic Segmentation</td>
<td width="16%" align="center">CVM 2024</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2209.07069">Paper</a><br><a href="https://github.com/GengxinLiu/ActiveST">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/c1ad788c-eb33-553a-9a82-9649252a9988-0.jpg" width="180" alt="Consistent Two-Flow Network for Tele-Registration of Point Clouds"></td>
<td width="41%" align="left">Consistent Two-Flow Network for Tele-Registration of Point Clouds</td>
<td width="16%" align="center">IEEE TVCG 2022</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2106.00329">Paper</a><br><a href="https://github.com/Salingo/CTF-Net">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/233d26d2-99d8-56d8-97d8-c6b8a2669a59-0.jpg" width="180" alt="Capturing, Reconstructing, and Simulating: The UrbanScene3D Dataset"></td>
<td width="41%" align="left">Capturing, Reconstructing, and Simulating: The UrbanScene3D Dataset</td>
<td width="16%" align="center">ECCV 2022</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2107.04286">Paper</a><br><a href="https://www.dropbox.com/sh/tx8n48ayjxjp9su/AACoNqF8VOosMvHXL1sDl4Qaa?dl=0">Dataset</a><br><a href="https://vcc.tech/UrbanScene3D">Demo</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/e9ce0851-c8f8-58d0-8673-3eeb537715e8-0.jpg" width="180" alt="ZigZagNet: Fusing Top-Down and Bottom-Up Context for Object Segmentation"></td>
<td width="41%" align="left">ZigZagNet: Fusing Top-Down and Bottom-Up Context for Object Segmentation</td>
<td width="16%" align="center">CVPR 2019</td>
<td width="15%" align="center"><a href="https://openaccess.thecvf.com/content_CVPR_2019/papers/Lin_ZigZagNet_Fusing_Top-Down_and_Bottom-Up_Context_for_Object_Segmentation_CVPR_2019_paper.pdf">Paper</a><br><a href="https://github.com/sitingshen/Detectron-ZZNet">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/6086f87a-e3a2-55ea-8f5e-2bbf5e2ff4b9-0.jpg" width="180" alt="Specular-to-Diffuse Translation for Multi-View Reconstruction"></td>
<td width="41%" align="left">Specular-to-Diffuse Translation for Multi-View Reconstruction</td>
<td width="16%" align="center">ECCV 2018</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/1807.05439">Paper</a><br><a href="https://github.com/wsh312/S2Dnet">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/115fcc60-c74a-5845-ba6f-61792309ff35-0.jpg" width="180" alt="Semantic Object Reconstruction via Casual Handheld Scanning"></td>
<td width="41%" align="left">Semantic Object Reconstruction via Casual Handheld Scanning</td>
<td width="16%" align="center">ACM TOG 2018</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3272127.3275024">Paper</a><br><a href="https://github.com/wenc13/Semantic-Object-Reconstruction">Code</a></td>
</tr>
</tbody>
</table>

### Visualization

<table width="100%">
<thead>
<tr>
<th width="28%" align="center">Preview</th>
<th width="41%" align="left">Title</th>
<th width="16%" align="center">Publication</th>
<th width="15%" align="center">Links</th>
</tr>
</thead>
<tbody>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/91ee5e34-ed2d-506a-a267-6a43384afcae-0.jpg" width="180" alt="Sticky Links: Encoding Quantitative Data of Graph Edges"></td>
<td width="41%" align="left">Sticky Links: Encoding Quantitative Data of Graph Edges</td>
<td width="16%" align="center">IEEE TVCG 2024</td>
<td width="15%" align="center"><a href="https://doi.org/10.1109/TVCG.2024.3388562">Paper</a><br><a href="https://github.com/SZUVIZ/StickyLinks">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/18a39ba9-f8bd-5d18-95bd-ebfe5554e254-0.jpg" width="180" alt="Self-Supervised Color-Concept Association via Image Colorization"></td>
<td width="41%" align="left">Self-Supervised Color-Concept Association via Image Colorization</td>
<td width="16%" align="center">IEEE TVCG 2022</td>
<td width="15%" align="center"><a href="https://doi.org/10.1109/TVCG.2022.3209481">Paper</a><br><a href="https://github.com/ZiqiYe77/CCAIC">Code</a><br><a href="https://content.ieeevis.org/year/2022/paper_v-full-1221.html">Demo</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/8589e613-b6e9-5ade-abc3-e573d0f33827-0.jpg" width="180" alt="Enhancing Static Charts with Data-Driven Animations"></td>
<td width="41%" align="left">Enhancing Static Charts with Data-Driven Animations</td>
<td width="16%" align="center">IEEE TVCG 2022</td>
<td width="15%" align="center"><a href="https://doi.org/10.1109/TVCG.2020.3037300">Paper</a><br><a href="https://github.com/vizgroup/DynamicEffect">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/214c98f0-5989-5e75-838d-c97dbeb1f3e9-0.jpg" width="180" alt="Shape-Driven Coordinate Ordering for Star Glyph Sets via Reinforcement Learning"></td>
<td width="41%" align="left">Shape-Driven Coordinate Ordering for Star Glyph Sets via Reinforcement Learning</td>
<td width="16%" align="center">IEEE TVCG 2021</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2103.02380">Paper</a><br><a href="https://github.com/Bachery/Shape-driven-Coordinate-Ordering">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/106f03a8-1374-5395-accb-1ec8a06e248a-0.jpg" width="180" alt="Modeling Just Noticeable Differences in Charts"></td>
<td width="41%" align="left">Modeling Just Noticeable Differences in Charts</td>
<td width="16%" align="center">IEEE TVCG 2021</td>
<td width="15%" align="center"><a href="https://doi.org/10.1109/TVCG.2021.3114874">Paper</a><br><a href="https://github.com/deardeer/JND-in-Charts">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/642a2765-b9b0-55a2-8d2a-f31fa4f9cceb-0.jpg" width="180" alt="Exploring Visual Information Flows in Infographics"></td>
<td width="41%" align="left">Exploring Visual Information Flows in Infographics</td>
<td width="16%" align="center">ACM CHI 2020</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3313831.3376263">Paper</a><br><a href="https://github.com/wangchufeng/Narrative-flow-web">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/96d9c0da-2795-5fa2-9630-ffbd9f3ae5d2-0.jpg" width="180" alt="Winglets: Visualizing Association with Uncertainty in Multi-Class Scatterplots"></td>
<td width="41%" align="left">Winglets: Visualizing Association with Uncertainty in Multi-Class Scatterplots</td>
<td width="16%" align="center">IEEE TVCG 2019</td>
<td width="15%" align="center"><a href="https://doi.org/10.1109/TVCG.2019.2934811">Paper</a><br><a href="https://github.com/DarkDisasters/Winglets">Code</a></td>
</tr>
</tbody>
</table>

### Human Computer Interaction

<table width="100%">
<thead>
<tr>
<th width="28%" align="center">Preview</th>
<th width="41%" align="left">Title</th>
<th width="16%" align="center">Publication</th>
<th width="15%" align="center">Links</th>
</tr>
</thead>
<tbody>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/01c49737-2fae-5831-91bb-e9e972a100a8-0.jpg" width="180" alt="Iconix: Controlling Semantics and Style in Progressive Icon Grids Generation"></td>
<td width="41%" align="left">Iconix: Controlling Semantics and Style in Progressive Icon Grids Generation</td>
<td width="16%" align="center">ACM CHI 2026</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3772318.3790694">Paper</a><br><a href="https://github.com/Young-Allen/Iconix">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/57782b18-7005-5ac6-810c-5a74b3a9d0ae-0.jpg" width="180" alt="Creative Blends of Visual Concepts"></td>
<td width="41%" align="left">Creative Blends of Visual Concepts</td>
<td width="16%" align="center">ACM CHI 2025</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2502.16062">Paper</a><br><a href="https://github.com/ZhenyaoZhang/Creative-Blends-of-Visual-Concepts">Code</a></td>
</tr>
</tbody>
</table>

### Robotics

<table width="100%">
<thead>
<tr>
<th width="28%" align="center">Preview</th>
<th width="41%" align="left">Title</th>
<th width="16%" align="center">Publication</th>
<th width="15%" align="center">Links</th>
</tr>
</thead>
<tbody>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/8c1e4312-d3e4-566f-9217-b0ea48e0071a-0.jpg" width="180" alt="Neural Packing: From Visual Sensing to Reinforcement Learning"></td>
<td width="41%" align="left">Neural Packing: From Visual Sensing to Reinforcement Learning</td>
<td width="16%" align="center">ACM TOG 2023</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3618354">Paper</a><br><a href="https://github.com/Juzhan/Neural-Packing">Code</a><br><a href="https://www.youtube.com/watch?v=3dB-YHAP5RM">Demo</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/1cf34bbb-3beb-55ef-963d-7957b41e5db5-0.jpg" width="180" alt="NIFT: Neural Interaction Field and Template for Object Manipulation"></td>
<td width="41%" align="left">NIFT: Neural Interaction Field and Template for Object Manipulation</td>
<td width="16%" align="center">ICRA 2023</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2210.10992">Paper</a><br><a href="https://github.com/zzilch/NIFT">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/6aa29dce-da12-5303-a7b6-3e21d8323978-0.jpg" width="180" alt="Learning High-DOF Reaching-and-Grasping via Dynamic Representation of Gripper-Object Interaction"></td>
<td width="41%" align="left">Learning High-DOF Reaching-and-Grasping via Dynamic Representation of Gripper-Object Interaction</td>
<td width="16%" align="center">ACM TOG 2022</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2204.13998">Paper</a><br><a href="https://github.com/qijinshe/IBS-Grasping">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/9455f75d-1b68-58b0-956a-ebaef2655f5a-0.jpg" width="180" alt="TAP-Net: Transport-and-Pack Using Reinforcement Learning"></td>
<td width="41%" align="left">TAP-Net: Transport-and-Pack Using Reinforcement Learning</td>
<td width="16%" align="center">ACM TOG 2020</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3414685.3417796">Paper</a><br><a href="https://github.com/Juzhan/TAP-Net">Code</a></td>
</tr>
</tbody>
</table>

### System & Control

<table width="100%">
<thead>
<tr>
<th width="28%" align="center">Preview</th>
<th width="41%" align="left">Title</th>
<th width="16%" align="center">Publication</th>
<th width="15%" align="center">Links</th>
</tr>
</thead>
<tbody>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/c73c2d9a-0e23-5301-95e2-1363391d93ba-0.jpg" width="180" alt="ScanBot: Autonomous Reconstruction via Deep Reinforcement Learning"></td>
<td width="41%" align="left">ScanBot: Autonomous Reconstruction via Deep Reinforcement Learning</td>
<td width="16%" align="center">ACM TOG 2023</td>
<td width="15%" align="center"><a href="https://hezhicao.github.io/Scanbot/scanbot_files/scanbot.pdf">Paper</a><br><a href="https://github.com/HezhiCao/Scanbot">Code</a><br><a href="https://hezhicao.github.io/Scanbot/">Demo</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/ed4e3d18-85e8-5311-8ed9-4ea4510d0248-0.jpg" width="180" alt="Interaction-Driven Active 3D Reconstruction with Object Interiors"></td>
<td width="41%" align="left">Interaction-Driven Active 3D Reconstruction with Object Interiors</td>
<td width="16%" align="center">ACM TOG 2023</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3618327">Paper</a><br><a href="https://github.com/Salingo/Interaction-Driven-Reconstruction">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/7925666e-cc18-5c66-aee3-180046a921d7-0.jpg" width="180" alt="Autonomous Outdoor Scanning via Online Topological and Geometric Path Optimization"></td>
<td width="41%" align="left">Autonomous Outdoor Scanning via Online Topological and Geometric Path Optimization</td>
<td width="16%" align="center">IEEE TITS 2022</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2012.12642">Paper</a><br><a href="https://github.com/alualu628628/Autonomous-Outdoor-Scanning-via-Online-Topological-and-Geometric-Path-Optimization">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/c3d8a3b0-b755-51c6-b3ff-ed79b68c3f55-0.jpg" width="180" alt="Asynchronous Collaborative Autoscanning with Mode Switching for Multi-Robot Scene Reconstruction"></td>
<td width="41%" align="left">Asynchronous Collaborative Autoscanning with Mode Switching for Multi-Robot Scene Reconstruction</td>
<td width="16%" align="center">ACM TOG 2022</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/3550454.3555483">Paper</a><br><a href="https://github.com/GuoJunfu-tech/sem_co_scan">Code</a><br><a href="https://guojunfu-tech.github.io/AsyncScan/">Demo</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/4423520a-fb4f-5440-a88e-8f265491b02b-0.jpg" width="180" alt="3D Attention-Driven Depth Acquisition for Object Identification"></td>
<td width="41%" align="left">3D Attention-Driven Depth Acquisition for Object Identification</td>
<td width="16%" align="center">ACM TOG 2016</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/2980179.2980224">Paper</a><br><a href="https://github.com/kevin-kaixu/multi_view_ram">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/124a13e2-6415-5344-93ae-709ccfb7d59e-0.jpg" width="180" alt="Quality-Driven Poisson-Guided Autoscanning"></td>
<td width="41%" align="left">Quality-Driven Poisson-Guided Autoscanning</td>
<td width="16%" align="center">ACM TOG 2014</td>
<td width="15%" align="center"><a href="https://doi.org/10.1145/2661229.2661242">Paper</a><br><a href="https://github.com/sunwaylive/quality-driven-poisson-guided-autoscanning">Code</a></td>
</tr>
</tbody>
</table>

### Machine Learning

<table width="100%">
<thead>
<tr>
<th width="28%" align="center">Preview</th>
<th width="41%" align="left">Title</th>
<th width="16%" align="center">Publication</th>
<th width="15%" align="center">Links</th>
</tr>
</thead>
<tbody>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/b5a92688-2316-5dbb-8b56-2a6def60c3ba-0.jpg" width="180" alt="Tail Cues, Principal Corrections: Plug-and-Play Rectification for Open-Set Test-Time Adaptation"></td>
<td width="41%" align="left">Tail Cues, Principal Corrections: Plug-and-Play Rectification for Open-Set Test-Time Adaptation</td>
<td width="16%" align="center">NeurIPS 2026</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2610.36870">Paper</a><br><a href="https://github.com/ekyle0522/TALOR">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/8a75028d-c8e3-56ae-9216-efa365fc10e5-0.jpg" width="180" alt="SemPA: Improving Sentence Embeddings of Large Language Models through Semantic Preference Alignment"></td>
<td width="41%" align="left">SemPA: Improving Sentence Embeddings of Large Language Models through Semantic Preference Alignment</td>
<td width="16%" align="center">ACL Findings 2026</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2601.05075">Paper</a><br><a href="https://github.com/szu-tera/SemPA">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/c50cfbe1-bc41-5ccf-b647-6b9ac8f0bfe5-0.jpg" width="180" alt="Improving Sparse Autoencoder with Dynamic Attention"></td>
<td width="41%" align="left">Improving Sparse Autoencoder with Dynamic Attention</td>
<td width="16%" align="center">CVPR 2026</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2604.14925">Paper</a><br><a href="https://github.com/qyj-bkjx/Sparsemax-SAE">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/763be4bd-9b42-5252-82c5-a892f8fe4db7-0.jpg" width="180" alt="DySem: Uncovering Dynamic Semantic Components of Large Language Models for Calculating Semantic Textual Similarity"></td>
<td width="41%" align="left">DySem: Uncovering Dynamic Semantic Components of Large Language Models for Calculating Semantic Textual Similarity</td>
<td width="16%" align="center">EMNLP 2026</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2605.29751">Paper</a><br><a href="https://github.com/szu-tera/DySem">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/a6ea338b-0d09-5052-b6f5-10b54c3bd5ae-0.jpg" width="180" alt="CARE: Class-Adaptive Expert Consensus for Reliable Learning with Long-Tailed Noisy Labels"></td>
<td width="41%" align="left">CARE: Class-Adaptive Expert Consensus for Reliable Learning with Long-Tailed Noisy Labels</td>
<td width="16%" align="center">ICML 2026</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2605.23254">Paper</a><br><a href="https://github.com/qwq123-study/CARE">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/ca2e05bc-ee34-5423-adfd-8e5ea5cd0d73-0.jpg" width="180" alt="Beyond Majority Voting: Towards Fine-Grained and More Reliable Reward Signal for Test-Time Reinforcement Learning"></td>
<td width="41%" align="left">Beyond Majority Voting: Towards Fine-Grained and More Reliable Reward Signal for Test-Time Reinforcement Learning</td>
<td width="16%" align="center">ACL 2026</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2512.15146">Paper</a><br><a href="https://github.com/szu-tera/SCOPE">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/c3412a32-4bd2-503f-aa76-a3b0f4f0becd-0.jpg" width="180" alt="Back to Source: Open-Set Continual Test-Time Adaptation via Domain Compensation"></td>
<td width="41%" align="left">Back to Source: Open-Set Continual Test-Time Adaptation via Domain Compensation</td>
<td width="16%" align="center">CVPR 2026</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2604.21772">Paper</a><br><a href="https://github.com/ekyle0522/DOCO">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/c8a12d50-d4ab-5b79-9102-7b72c6114fd2-0.jpg" width="180" alt="Assessment of Generative Named Entity Recognition in the Era of Large Language Models"></td>
<td width="41%" align="left">Assessment of Generative Named Entity Recognition in the Era of Large Language Models</td>
<td width="16%" align="center">EMNLP Findings 2026</td>
<td width="15%" align="center"><a href="https://aclanthology.org/2026.findings-emnlp.1706/">Paper</a><br><a href="https://github.com/szu-tera/LLMs4NER">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/a806a25a-4054-5a6a-986c-45b255619bcc-0.jpg" width="180" alt="AnchorMem: Anchored Facts with Associative Contexts for Building Memory in Large Language Models"></td>
<td width="41%" align="left">AnchorMem: Anchored Facts with Associative Contexts for Building Memory in Large Language Models</td>
<td width="16%" align="center">ACL Findings 2026</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2604.17377">Paper</a><br><a href="https://github.com/szu-tera/AnchorMem">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/e783110d-ce82-5fa0-a1df-2c50046e181e-0.jpg" width="180" alt="Ranked Voting Based Self-Consistency of Large Language Models"></td>
<td width="41%" align="left">Ranked Voting Based Self-Consistency of Large Language Models</td>
<td width="16%" align="center">ACL Findings 2025</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2505.10772">Paper</a><br><a href="https://github.com/szu-tera/RankedVotingSC">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/5ff88166-29f5-54ba-9947-46cb838623f8-0.jpg" width="180" alt="Out-of-Distribution Detection with Prototypical Outlier Proxy"></td>
<td width="41%" align="left">Out-of-Distribution Detection with Prototypical Outlier Proxy</td>
<td width="16%" align="center">AAAI 2025</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2412.16884">Paper</a><br><a href="https://github.com/GMR523/POP">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/fc0a4d1b-6718-5e17-b5db-f287fc0413ed-0.jpg" width="180" alt="LDIR: Low-Dimensional Dense and Interpretable Text Embeddings with Relative Representations"></td>
<td width="41%" align="left">LDIR: Low-Dimensional Dense and Interpretable Text Embeddings with Relative Representations</td>
<td width="16%" align="center">ACL Findings 2025</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2505.10354">Paper</a><br><a href="https://github.com/szu-tera/LDIR">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/c603a09d-5010-5212-830e-31313b881f84-0.jpg" width="180" alt="Feature Fusion from Head to Tail for Long-Tailed Visual Recognition"></td>
<td width="41%" align="left">Feature Fusion from Head to Tail for Long-Tailed Visual Recognition</td>
<td width="16%" align="center">AAAI 2024</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2306.06963">Paper</a><br><a href="https://github.com/Keke921/H2T">Code</a></td>
</tr>
<tr>
<td width="28%" align="center"><img src="public/assets/papers/c0512142-c900-50ad-abae-b59fbef432ec-0.jpg" width="180" alt="Adjusting Logit in Gaussian Form for Long-Tailed Visual Recognition"></td>
<td width="41%" align="left">Adjusting Logit in Gaussian Form for Long-Tailed Visual Recognition</td>
<td width="16%" align="center">IEEE TAI 2024</td>
<td width="15%" align="center"><a href="https://arxiv.org/abs/2305.10648">Paper</a><br><a href="https://github.com/Keke921/GCLLoss">Code</a></td>
</tr>
</tbody>
</table>

## Posts

| Title | Summary | Author | Tags |
| --- | --- | --- | --- |
| [\[指引\]如何通过GitHub组织参与VCC的集体学术生活](https://vcc-szu.github.io/#post/1) | 了解如何加入 VCC GitHub 组织、转移项目，以及申请项目置顶。 | [mchhui](https://github.com/mchhui) | 指引 · GitHub |
