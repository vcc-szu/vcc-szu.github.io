// A stop is keyed by the permanent roster ID, independent of CSV order.
// Columns: ID, short map label, scene, x, depth, label position (1 below, -1 above), shared route.
// Curves show topics in publication order. They do not assert citation or code dependencies.
export const routes = [
 {
  id: 'robotics', name: 'Robotics', color: '#088c84', y: 98,
  via: [[302,98], [350,71]],
  stops: [
   ['124a13e2-6415-5344-93ae-709ccfb7d59e', 'AutoScan', 'scanner', 169, 98],
   ['4423520a-fb4f-5440-a88e-8f265491b02b', 'Depth acquisition', 'scanner', 215, 98],
   ['9455f75d-1b68-58b0-956a-ebaef2655f5a', 'TAP-Net', 'packing', 433, 71, 1],
   ['c3d8a3b0-b755-51c6-b3ff-ed79b68c3f55', 'Multi-robot scanning', 'scanner', 482, 71],
   ['7925666e-cc18-5c66-aee3-180046a921d7', 'Outdoor scanning', 'scanner', 518, 98],
   ['6aa29dce-da12-5303-a7b6-3e21d8323978', 'Robotic grasp', 'arm', 554, 98],
   ['8c1e4312-d3e4-566f-9217-b0ea48e0071a', 'TAP-Net++', 'packing', 607, 100, 1],
   ['1cf34bbb-3beb-55ef-963d-7957b41e5db5', 'NIFT', 'arm', 643, 100],
   ['c73c2d9a-0e23-5301-95e2-1363391d93ba', 'ScanBot', 'scanner', 713, 130, 1, 'reconstruction']
  ]
 },
 {
  id: 'reconstruction', name: '3D Reconstruction', color: '#2774cf', y: 162,
  stops: [
   ['dc36a8f2-2093-5ce1-ad5a-0086f7eac7fa', 'Surface recovery', 'cloud', 165, 162],
   ['decfa3e0-8d66-5260-9c8f-9587f35aa5e5', 'Glass reconstruction', 'vessel', 262, 162],
   ['115fcc60-c74a-5845-ba6f-61792309ff35', 'Handheld scanning', 'scanner', 301, 162],
   ['6086f87a-e3a2-55ea-8f5e-2bbf5e2ff4b9', 'S2Dnet', 'vessel', 345, 192, 1],
   ['c6591dc3-c6a5-59e4-9057-5e509a497b37', 'Point upsampling', 'cloud', 389, 192],
   ['547b7507-ece7-5d6f-99f5-e67ba96828a8', 'Refraction tracing', 'vessel', 432, 159],
   ['8680fe82-4df3-58e5-9722-126cc6f86db7', 'TreePartNet', 'treeCloud', 481, 177, 1, 'geometry'],
   ['c1ad788c-eb33-553a-9a82-9649252a9988', 'Tele-registration', 'cloud', 518, 151],
   ['d00f381d-7982-5f71-8d60-8b405c676380', 'Shape completion', 'cloud', 552, 151],
   ['233d26d2-99d8-56d8-97d8-c6b8a2669a59', 'UrbanScene3D', 'city', 582, 151, 1],
   ['ed4e3d18-85e8-5311-8ed9-4ea4510d0248', 'Object interiors', 'cabinet', 655, 162],
   ['91ed7aa3-4e91-586e-9fab-12b53bc814a8', 'FRI-Net', 'floor', 754, 184, 1],
   ['2469549e-a4a0-5969-8379-8d3fa11ae8fc', 'House wireframes', 'house', 782, 184],
   ['ac09f1c4-f620-5b78-800a-37e4bb941b25', 'VTR', 'views', 842, 162],
   ['ab725327-b57b-5d42-b5e1-6abedd89b13a', 'Radiance fields', 'city', 923, 168],
   ['5aa43752-b7ce-5ed8-9f11-eae784c4e4db', 'CRAB', 'city', 1070, 168, 1]
  ]
 },
 {
  id: 'geometry', name: '3D Geometry', color: '#7a59c5', y: 233,
  via: [[583,227], [645,227], [906,224]],
  stops: [
   ['965fa848-ab6e-507f-a38b-16524fcf8c39', 'L1 skeleton', 'tree', 173, 233],
   ['7b3c7d0f-7d51-50e8-af26-16dc4f1552bd', 'Cylinders', 'cad', 215, 233],
   ['bfa6f835-47a1-5f89-a87d-3c3887d90613', 'Shape style', 'chair', 252, 233],
   ['e6ddfdbc-c732-57eb-91e2-02f3621b8c32', 'Symmetry', 'cad', 282, 233],
   ['71f93a01-8454-5bee-b073-126b7b66dcbe', 'G2L', 'chair', 315, 260],
   ['ae492fdb-6154-559b-a518-c71ee5250bfe', 'P2P-NET', 'cloud', 345, 260],
   ['0d7bb6bb-41ca-5bac-bf09-2375298fc7f7', 'LOGAN', 'chair', 376, 260],
   ['1b0f31a1-8eee-5970-b0f9-edfb36faeb2b', 'SAGNet', 'chair', 405, 260, 1],
   ['f3cd735d-cc13-51c7-853e-4453389544c3', 'L-systems', 'tree', 437, 227],
   ['d332e7f3-b105-5fe2-8b90-e40c5bbab64a', 'UprightRL', 'chair', 535, 227],
   ['2876e2d4-e55f-56cb-b04d-f38231bf4e42', 'ARO-Net', 'vessel', 620, 227, 1],
   ['72de798a-42a8-5720-b143-03559de2bccb', 'MATTopo', 'cad', 672, 227],
   ['207d6dae-60a8-51f7-9373-2ce9c8a00ad7', 'Point-StyleGAN', 'cloud', 729, 258, 1],
   ['1d9b7573-6db0-55ee-8a6e-85b309b3ba2a', 'Split-and-Fit', 'cad', 769, 258],
   ['31b9f1ea-0876-556b-84fa-6c577ecd2873', 'CLR-Wire', 'wire', 805, 224],
   ['982fbc06-a545-5e6f-8dff-32ff978242de', 'HoLa', 'cad', 856, 224, 1],
   ['b0714a8a-b3de-5532-8406-776e2bf9daa2', 'Mesh textures', 'vessel', 979, 269, 1, 'materials']
  ]
 },
 {
  id: 'materials', name: 'Textures & Sampling', color: '#c68516', y: 311,
  via: [[467,295], [709,295], [870,330], [935,269], [1023,311]],
  stops: [
   ['6c1fadc0-7269-5a1d-8103-1c9b9d03a2d3', 'LDBN', 'points', 209, 311, 1],
   ['a33a2f33-1b78-5417-b6aa-056206960edf', 'ART', 'points', 259, 311],
   ['63a193b8-f531-5c59-924f-0d83c8d3e19c', 'Texture synthesis', 'tiles', 298, 341],
   ['90d8b5bd-c1c4-5844-b269-de1aed52523d', 'Texture expansion', 'tiles', 357, 341],
   ['7b00f880-6878-5443-bfde-21efd831259c', 'Point patterns', 'points', 403, 341],
   ['d4bd5087-88e4-5a73-bcde-2668c639cf0c', 'Material transfer', 'vessel', 542, 295],
   ['d171fad8-f510-57db-afac-bf8ee476c52b', 'Texture mapping', 'tiles', 611, 295],
   ['03f1be7d-d33f-558a-8de2-66330a0b5241', 'TwinTex', 'house', 654, 295, 1],
   ['a6c37170-9adc-5a33-8791-d8e9e2949722', 'Self-rectification', 'tiles', 749, 330],
   ['5998f235-a272-5aed-8004-e48af5ae5e95', 'NILE', 'points', 1074, 311, 1]
  ]
 },
 {
  id: 'design', name: 'Design & Visualization', color: '#ca5969', y: 383,
  via: [[633,378], [945,378], [984,412]],
  stops: [
   ['96d9c0da-2795-5fa2-9630-ffbd9f3ae5d2', 'Winglets', 'points', 376, 383, 1],
   ['642a2765-b9b0-55a2-8d2a-f31fa4f9cceb', 'Infographics', 'chart', 428, 383],
   ['2515ca56-be19-5da1-b5f2-ac8a244c2003', 'Graph2Plan', 'floor', 466, 410, 1],
   ['106f03a8-1374-5395-accb-1ec8a06e248a', 'Chart perception', 'chart', 499, 410],
   ['214c98f0-5989-5e75-838d-c97dbeb1f3e9', 'Star glyphs', 'graph', 529, 410],
   ['8589e613-b6e9-5ade-abc3-e573d0f33827', 'Chart animation', 'chart', 562, 410],
   ['05b09c4c-a3c4-52b4-bce6-7aaec115c733', 'Layout blending', 'tiles', 591, 378],
   ['91ee5e34-ed2d-506a-a267-6a43384afcae', 'Sticky Links', 'graph', 699, 378, 1],
   ['57782b18-7005-5ac6-810c-5a74b3a9d0ae', 'Creative Blends', 'icons', 805, 378],
   ['ed5100b9-6dd5-5dbd-8598-dc0382356eb7', 'StructLayoutFormer', 'tiles', 851, 378],
   ['01c49737-2fae-5831-91bb-e9e972a100a8', 'Iconix', 'icons', 1064, 412, 1, 'images']
  ]
 },
 {
  id: 'images', name: 'Image Generation', color: '#db6c30', y: 455,
  via: [[278,455], [460,455], [490,479], [610,479], [645,444]],
  stops: [
   ['28e5e09e-b388-5057-a30d-dcfbef76cf56', 'Mind the Gap', 'layers', 184, 455],
   ['2f91205a-c731-50f0-bfec-149db81572ea', 'ETNet', 'image', 305, 455, 1],
   ['18a39ba9-f8bd-5d18-95bd-ebfe5554e254', 'Color concepts', 'image', 554, 479],
   ['46ab7d22-513d-51f7-aa4a-b29629b487a4', 'Face stylization', 'image', 681, 444],
   ['0e5d00c9-f44f-5a1b-a135-15b11eaad183', 'Attention Distillation', 'image', 807, 444],
   ['397c061d-da9d-5511-8593-b30434f6169e', 'AiS', 'image', 897, 444, 1],
   ['4fca0a0e-00d8-542d-bc2f-f87a64bcd669', 'Image layers', 'layers', 981, 455],
   ['386567e3-d0cf-5b8e-9a09-cc8cea24b2eb', 'SketchFlow', 'sketch', 1019, 455, 1],
   ['7272e466-4577-5368-95a2-dfa516fc4465', 'StrokeFusion', 'sketch', 1100, 455]
  ]
 },
 {
  id: 'emotion', name: 'Visual Emotion', color: '#b73d8a', y: 528,
  via: [[890,528]],
  stops: [
   ['c9ee126d-e5d0-59de-8bfd-e68a198c362c', 'EmoSet', 'gallery', 621, 528, 1],
   ['eac33d6f-1596-5093-9d5b-d13208566840', 'EmoGen', 'image', 745, 528, 1],
   ['6f5d9a4e-9d74-5495-9011-bb26b4bb7426', 'EmoEdit', 'image', 842, 528, 1],
   ['f3b1e91b-ea39-5a0a-9852-a74b2aa10ee0', 'EmoStyle', 'style', 938, 491, 1, 'images'],
   ['13b6e077-c703-5c95-a9d9-b2fa56a4697f', 'EmoCtrl', 'image', 1002, 528],
   ['573ba555-2de7-59f3-b790-64f1a2f208a3', 'EmoStory', 'gallery', 1072, 528, 1]
  ]
 },
 {
  id: 'motion', name: 'Motion & Interaction', color: '#54892a', y: 598,
  via: [[468,564], [502,598], [846,598], [892,574]],
  stops: [
   ['e6377a65-e63f-5ea7-b7de-9e79477334a9', 'Foldable furniture', 'chair', 164, 598],
   ['9e27329c-d8d3-5d5e-9c92-92d42ba0056a', 'Object function', 'chair', 211, 598],
   ['9f126677-b2e6-514a-8b2d-54f5212365a9', 'Function prediction', 'chair', 290, 564],
   ['d94ca5d3-5c79-539b-ac5e-f6aacfd7ae78', 'RPM-Net', 'cabinet', 373, 564, 1],
   ['1ec4f117-1c3b-5159-b37f-54eaaed2c98f', 'Object motion', 'cabinet', 623, 598],
   ['a27a2735-1db4-5791-9cc3-5972696827d6', 'InterFusion', 'sitting', 692, 598, 1],
   ['0c1beb10-eac8-5117-8dea-da8705e8c8b3', 'LGTM', 'walking', 774, 598, 1],
   ['f5c0f442-6922-5896-8b4d-8145a8c66732', 'EnvSocial-Diff', 'crowd', 968, 598, 1, 'vision']
  ]
 },
 {
  id: 'vision', name: 'Scene Perception', color: '#008dab', y: 674,
  via: [[490,674], [526,643], [575,643], [820,674], [848,647]],
  stops: [
   ['e9ce0851-c8f8-58d0-8673-3eeb537715e8', 'ZigZagNet', 'layers', 395, 674, 1],
   ['c8c6b8f0-be43-53d6-af17-2a02509c8248', 'UrbanBIS', 'city', 610, 674, 1],
   ['38e0c46b-0f73-5ae4-a475-bcf70106f1f7', 'Scene segmentation', 'city', 654, 674],
   ['7e3ba415-0ec9-5864-8156-cd29168d6b74', 'APF', 'cloud', 695, 674],
   ['30d6cbd1-2514-5f7d-bb86-143378fd0066', 'People detection', 'views', 727, 674],
   ['fdaed1a3-fe1e-5c4b-a2dd-751bafd684db', 'M-MVOT', 'tracking', 766, 674, 1],
   ['3b90b08b-fc7c-55be-8f8a-79a7ef56e93d', 'OBBSeg', 'layers', 897, 660],
   ['acc4f485-e9a5-52ae-83ce-6811ec8a4354', 'SynMVCrowd', 'tracking', 933, 660],
   ['91b0fc36-fd12-5f89-9991-c6da24ed649b', 'MVOT-Track', 'tracking', 999, 655, 1],
   ['ad27689c-2763-55ba-864c-d5c2510cab47', 'MVTrackTrans', 'tracking', 1032, 655],
   ['6f77d436-dfad-57fe-8b34-8b326ab3f965', 'PointLLM-R', 'cloud', 1066, 693, 0, 'learning'],
   ['dc185460-2389-591d-840c-c2392fd44d80', 'KeyVT', 'views', 1103, 628]
  ]
 },
 {
  id: 'learning', name: 'Language & Learning', color: '#585ec1', y: 747,
  stops: [
   ['c0512142-c900-50ad-abae-b59fbef432ec', 'GCL', 'embedding', 659, 747],
   ['c603a09d-5010-5212-830e-31313b881f84', 'H2T', 'embedding', 753, 747, 1],
   ['5ff88166-29f5-54ba-9947-46cb838623f8', 'POP', 'embedding', 804, 747],
   ['fc0a4d1b-6718-5e17-b5db-f287fc0413ed', 'LDIR', 'embedding', 832, 747],
   ['e783110d-ce82-5fa0-a1df-2c50046e181e', 'Ranked voting', 'network', 862, 747],
   ['c3412a32-4bd2-503f-aa76-a3b0f4f0becd', 'DOCO', 'network', 901, 774],
   ['b5a92688-2316-5dbb-8b56-2a6def60c3ba', 'TALOR', 'embedding', 951, 774, 1],
   ['a6ea338b-0d09-5052-b6f5-10b54c3bd5ae', 'CARE', 'embedding', 999, 774],
   ['c50cfbe1-bc41-5ccf-b647-6b9ac8f0bfe5', 'Sparsemax SAE', 'network', 1033, 774],
   ['a806a25a-4054-5a6a-986c-45b255619bcc', 'AnchorMem', 'network', 922, 724, 0],
   ['c8a12d50-d4ab-5b79-9102-7b72c6114fd2', 'Named entities', 'network', 950, 718],
   ['ca2e05bc-ee34-5423-adfd-8e5ea5cd0d73', 'SCOPE', 'network', 981, 718],
   ['763be4bd-9b42-5252-82c5-a892f8fe4db7', 'DySem', 'embedding', 1013, 718],
   ['8a75028d-c8e3-56ae-9216-efa365fc10e5', 'SemPA', 'embedding', 1100, 744, 1]
  ]
 }
];

// Each exhibit provides a larger target for an associated station.
export const exhibits = [
 {station: 'Robotic grasp', model: 'arm', x: 287, y: 80, size: 1.04},
 {station: 'TAP-Net++', model: 'packing', x: 607, y: 83, size: .66},
 {station: 'TreePartNet', model: 'tree', x: 481, y: 161, size: .74},
 {station: 'UprightRL', model: 'chair', x: 554, y: 219, size: .65, yaw: .78},
 {station: 'HoLa', model: 'cad', x: 875, y: 209, size: .68, yaw: -.6},
 {station: 'TwinTex', model: 'house', x: 571, y: 286, size: .78},
 {station: 'Chart animation', model: 'chart', x: 230, y: 395, size: 1.03, yaw: -.45},
 {station: 'Sticky Links', model: 'graph', x: 711, y: 366, size: .64},
 {station: 'EmoSet', model: 'gallery', x: 426, y: 528, size: 1.23, yaw: .28},
 {station: 'LGTM', model: 'walking', x: 775, y: 590, size: .68},
 {station: 'VTR', model: 'views', x: 263, y: 688, size: 1.17, yaw: .45},
 {station: 'Sparsemax SAE', model: 'network', x: 574, y: 738, size: .89},
 {station: 'CRAB', model: 'campus', x: 952, y: 104, size: 1.7}
];
