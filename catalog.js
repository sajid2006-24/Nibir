/* ════════════════════════════════════════════════
   SCENTORIUM BD — CATALOG JS v2
   40 products / page · 9 pages · full pagination
════════════════════════════════════════════════ */

/* ── PHOTOS ── */
const PHOTOS = [
  'photos/0051be7d-a23b-447c-a99e-7e6f0aace1de_613x.progressive.webp',
  'photos/035420c1-f24c-4bdb-9df7-3d79fd33e6b0_00be003d-28bb-4147-a112-ad67d1ff1236_613x.progressive.webp',
  'photos/06284794-f695-4292-aa0d-877fb21b8f22_af76eea4-80e0-4040-a86b-d7a0ada96d6f_613x.progressive.webp',
  'photos/07ea68b1-f13e-46d8-a2f8-54b75622a3c6_8a04eae7-246a-48af-a6f2-ce56daed83e9_613x.progressive.webp',
  'photos/0c98b391-bf8e-46d3-88ec-134d68d04b89_40a7d976-9a96-4ff1-be5b-bc36c1d07e5e_613x.progressive.webp',
  'photos/0f0fd74e-4ac9-44d2-97e1-667d8f7de08c_d036cbb8-38a4-4402-8cec-6e77f33a77ed_613x.progressive.webp',
  'photos/1111968_613x.progressive.webp',
  'photos/1112170_613x.progressive.webp',
  'photos/1289372_613x.progressive.webp',
  'photos/1289377_613x.progressive.webp',
  'photos/15485439-d441-4de6-8621-04c0d3ed8638_28172e54-c79a-4d38-8058-a4f212cb0ca1_613x.progressive.webp',
  'photos/17156895-4edc-4001-b4b5-dd6f8216b677_613x.progressive.webp',
  'photos/1b6085f4-cbc5-41b8-83de-97c9e8b12bfc_613x.progressive.webp',
  'photos/1dc4d109-6944-427e-b7ab-b615f26a9801_19a1621c-0f2b-4ea7-8524-b44a0d500ea5_613x.progressive.webp',
  'photos/1ea4def3-17b0-4c35-8177-81ac04788c90_613x.progressive.webp',
  'photos/20c44979-8db2-441a-8b87-fe95fc061c4e_77a52d15-42a8-470f-adc3-08caf90cb04e_613x.progressive.webp',
  'photos/22bf3fe9-4d5d-40ee-9414-88e2929e3b4b_f1c84fe7-0c6a-4a08-9a80-c9a5d43e86c1_613x.progressive.webp',
  'photos/237d62e1-86e2-47ef-887b-3d9ccde9876e_909545d7-e0d7-4978-badf-e342de135904_613x.progressive.webp',
  'photos/26ceef70-1a5c-497c-90ec-edc601855a86_613x.progressive.webp',
  'photos/27668bb0-b549-46ad-ae5e-e537b34a8e26_b378c643-b33a-433b-9cfe-08aecdeb66ef_613x.progressive.webp',
  'photos/280b5582-b5fa-422f-883c-e34322367c1b_49aba9e1-0463-4863-b69a-563f72196d0d_613x.progressive.webp',
  'photos/2d975122-f2ca-4ad7-ad26-20b275d3c155_5ca5502a-d08d-4f68-81b2-e16ce683f8cb_613x.progressive.webp',
  'photos/300830d8-1e3d-4e3f-81e0-58d2a9e09dda_6b29f8fe-c5c5-4923-b044-b76a8c318fe4_613x.progressive.webp',
  'photos/3146f85c-d272-4608-980f-2071e99b1697_613x.progressive.webp',
  'photos/320766a6-a972-428f-9ef6-c6f4a7c8a8fc_f4b397c4-168a-4ecd-9458-2dd389a3a087_613x.progressive.webp',
  'photos/37a735b6-873c-484d-8ba3-0593edf0bb0d_613x.progressive.webp',
  'photos/38808e06-8f42-4210-9362-7a6b8023efb8_38c65d81-3a5e-46bf-be9e-988d3cca6216_613x.progressive.webp',
  'photos/39a552e4-7296-4fb7-97ef-c6912c77bcd5_613x.progressive.webp',
  'photos/3a44bb6f-f53c-4cee-b840-288ab1cc2a99_613x.progressive.webp',
  'photos/415ffeaf-f01c-49ee-bcec-5c034ac18689_3c95ef7e-0563-4951-b64c-16c82b163bdf_613x.progressive.webp',
  'photos/460150ed-65f9-4a1b-aeab-ca5eea17b8d4_ffe7f112-dd08-4df9-9727-b164ae4ebaae_613x.progressive.webp',
  'photos/46a95cc4-2067-4992-bef3-6fb9414d85b3_c59db76d-3765-438d-be8b-f497d537cb01_613x.progressive.webp',
  'photos/47aa099b-9485-4e3b-bade-33659cc75068_613x.progressive.webp',
  'photos/4e2acc0d-9922-41db-b522-b248afa80cbb_9d5ec1e7-f140-4920-9256-1b36e218eb3e_613x.progressive.webp',
  'photos/4ea02a73-424f-4514-b1c1-6ae588d61a39_613x.progressive.webp',
  'photos/50ff4cac-7b13-4414-a3eb-e8477a4b3782_613x.progressive.webp',
  'photos/52f37476-13c6-4347-84c6-ea6f625ee044_1485f5f4-22d0-49b0-9d7d-e233bab663f5_613x.progressive.webp',
  'photos/544529_613x.progressive.webp',
  'photos/544669_613x.progressive.webp',
  'photos/545602_613x.progressive.webp',
  'photos/546478_613x.progressive.webp',
  'photos/554b1281-1801-4387-94eb-cad04727c5a6_613x.progressive.webp',
  'photos/586d38b5-97b1-41c1-aaa5-a585e57e911b_613x.progressive.webp',
  'photos/600153_613x.progressive.webp',
  'photos/609e2ea1-8e8f-454a-9490-1ef91a7152d1_613x.progressive.webp',
  'photos/616666_613x.progressive.webp',
  'photos/616739_613x.progressive.webp',
  'photos/63d33b13-73d6-4df6-8021-90e5bcbde34c_8cba3ed2-9021-48ce-b510-7c64a0c07568_613x.progressive.webp',
  'photos/664f9a7f-2b73-46a7-8b92-6538b5aace7d_613x.progressive.webp',
  'photos/670e5135-5784-44dc-8589-a8e3976db884_613x.progressive.webp',
  'photos/68ae3b1b-cdd2-49dc-88a1-31be6053f882_cde9cb1d-194d-474b-ae73-eb8f49520c82_613x.progressive.webp',
  'photos/6be50eb0-7aa4-46ed-ba89-1802a3a12edf_613x.progressive.webp',
  'photos/6c746a87-c6b1-44eb-bad6-f7b838b1e52e_c48434ba-4230-47fe-af37-01e2f89d241f_613x.progressive.webp',
  'photos/70f8cddf-99a5-4d00-8fc9-4c08239248b9_08b3fcf3-5196-40a6-b47f-f7cffc124ceb_613x.progressive.webp',
  'photos/728baad0-695e-4dd5-8fc3-6e98bdcb0935_9d099a2f-2437-4211-932b-17ef01f96412_613x.progressive.webp',
  'photos/73d46133-3de8-482f-9c7d-8a6deff5b3b0_8cd8b7ad-4578-4d6e-920e-e1768b332084_613x.progressive.webp',
  'photos/780cc9d2-9d54-462f-b3bf-ae66a4c09b41_31644767-b3ba-4704-a5ca-3a03d0d1e6bc_613x.progressive.webp',
  'photos/7853d5c0-19ab-4584-8c0e-1922e5584f83_613x.progressive.webp',
  'photos/78900957-1647-417c-8e78-6e761a1b6839_a125883f-210c-487b-a475-d7e641d3dbe1_613x.progressive.webp',
  'photos/7c9e3c12-fff0-4f0f-b6a6-7e9ffde3571a_d6f1599d-89d6-4aef-a87e-a9e93731f125_613x.progressive.webp',
  'photos/7d1ad3b9-d97d-4dd6-81f6-41d9f595ee21_613x.progressive.webp',
  'photos/7fa8974b-3eef-46d3-b6fa-9f7c941d71d1_613x.progressive.webp',
  'photos/821571_613x.progressive.webp',
  'photos/822397_613x.progressive.webp',
  'photos/822453_613x.progressive.webp',
  'photos/822509_613x.progressive.webp',
  'photos/822527_613x.progressive.webp',
  'photos/82a13c8e-3213-46fa-9ff4-1f3e335a0627_613x.progressive.webp',
  'photos/850169d5-9dcf-4508-be0c-e10cc0d5a4f5_613x.progressive.webp',
  'photos/8519765a-6a50-4311-865f-26ed144c142d_7441343a-b110-45ce-92c2-8a270505eeaa_613x.progressive.webp',
  'photos/88598e4f-8d8b-4445-9f16-ab1fedb50a31_401c9293-8b7d-4236-b34a-52d817e25780_613x.progressive.webp',
  'photos/89e24d30-76db-41a9-bbff-cdb5d77651b9_613x.progressive.webp',
  'photos/8b7cafa2-528a-4a47-a07a-cc9220bcf132_dd8380c2-dacb-4fcd-8c0e-a5c75464b0a0_613x.progressive.webp',
  'photos/8bd52dc9-170e-42e4-83d5-c32b16008dcd_c7b51a44-5fed-4261-91c0-b259a112c2c2_613x.progressive.webp',
  'photos/8c5d597e-a804-4e48-8e89-c5b93a458fb4_613x.progressive.webp',
  'photos/8e75d564-252e-4155-89f2-8ac579e5de81_85034664-9a3c-4411-baf1-2ab57d8cbd26_613x.progressive.webp',
  'photos/90b762ea-080a-462a-b463-34628a897175_613x.progressive.webp',
  'photos/90e82cbe-52aa-4026-a905-d9b7ee528aac_613x.progressive.webp',
  'photos/90f64577-eec6-46f2-aa9d-50cb939091cc_613x.progressive.webp',
  'photos/956cfd65-3415-464e-ba39-a4eb51cda00f_613x.progressive.webp',
  'photos/965acb47-8be1-4c44-b935-3f7bebed6a57_6fc13795-7216-4dfd-8024-b67678d5f6ee_613x.progressive.webp',
  'photos/994da4c3-431f-4297-aae7-6ac1efc9bfbb_60f42704-6409-4247-a6dc-d787e9efa1a2_613x.progressive.webp',
  'photos/9b9fce44-b3ae-4204-a378-8a04769d696e_35dd01b9-098a-4b68-8b64-479d7b7636c1_613x.progressive.webp',
  'photos/9c23b3b3-d3fe-4253-9fe8-950da8b2ebb5_e757ca16-4af0-4f5c-ab54-9c73f3a2e152_613x.progressive.webp',
  'photos/9d243ece-079c-46a4-b426-9647016163fd_614914d7-9dad-47f0-830f-3d85bbf70dc4_613x.progressive.webp',
  'photos/9e1bf380-6880-4364-91f5-730202bb597b_613x.progressive.webp',
  'photos/a25efb55-cc20-47c1-bce1-267eae6dabfb_613x.progressive.webp',
  'photos/a66aca41-d8c0-4dc3-ba79-1c33f6cba8df_13a271ec-2537-490e-96dc-9b6b05111564_613x.progressive.webp',
  'photos/a7d8d696-7404-4af8-b3a4-20e714e9e312_41ddf4e4-08aa-4b71-9750-1897960e2f9b_613x.progressive.webp',
  'photos/aafd9086-2695-4942-8e01-e86fcc1f78bb_33473b8c-4dfb-4ab1-a8f9-c4cf78134c5e_613x.progressive.webp',
  'photos/abaf7081-a653-4552-af4a-dee8717e704d_613x.progressive.webp',
  'photos/acd0786e-75a9-4d3d-bf75-4b64fa293fda_db92aeec-c25f-40e4-9a7b-911bbea1130a_613x.progressive.webp',
  'photos/adad304d-4d76-4bef-851c-d338b4807884_9fce4f69-112e-4fb7-8285-ff9bcd49bff2_613x.progressive.webp',
  'photos/b08e786d-86b9-4f97-8de2-d53ecf7dad11_401875da-d9ec-4bc2-8391-e08ad265a191_613x.progressive.webp',
  'photos/b0ed4247-99a4-4a37-9b74-863ae81a9496_613x.progressive.webp',
  'photos/b2e0de0d-b587-4051-bb1d-c2168105a769_1fa7461a-441e-490a-a2d6-d9f99d448a3e_613x.progressive.webp',
  'photos/b611a706-1375-49bb-b9f1-8cb89ac9a4d5_f190f4a6-d2ca-42cc-8b72-e022032f3c91_613x.progressive.webp',
  'photos/b8ecc05f-5d50-407f-aaca-e0bb1a47bcee_3a9577ec-f1ab-4075-aef8-af9c3a4bb24f_613x.progressive.webp',
  'photos/bc30a061-33ad-437c-b878-d1a5d1cd4a45_811aaf99-1e1a-4e13-8dac-7a3eb882545f_613x.progressive.webp',
  'photos/bd2886c3-e1ec-40b5-b608-2a22d8e63f46_613x.progressive.webp',
  'photos/bd7d55f3-2838-408a-9913-88e3905cf4f9_613x.progressive.webp',
  'photos/c0dd46ef-7e8a-44ed-9541-78ce645627b9_0c003131-a974-49ff-907d-c5b5c1be2e06_613x.progressive.webp',
  'photos/c3d089f7-a932-4797-b738-4b804019c46f_613x.progressive.webp',
  'photos/c5105c7d-1898-4665-9b0f-9124e75b9790_613x.progressive.webp',
  'photos/ca8c55f4-24a1-4add-8116-c670b991dc16_613x.progressive.webp',
  'photos/cc16fb47-59ac-471e-9e72-f63fbe41408a_fec869d8-5f1e-4e8d-b19e-fe7f3bc286a8_613x.progressive.webp',
  'photos/cd0838e9-3122-4b9c-8e2d-8e69d51ea826_55de870c-8bf5-42b2-97ce-4dcb1e2915f0_613x.progressive.webp',
  'photos/d5ad0a76-ef1d-4de1-a024-bdc979559017_7a8a8d55-bf7a-43c6-b81b-7093dec1a2c2_613x.progressive.webp',
  'photos/d79d15ee-9c0c-4ee3-b19a-5757a3839455_20a179ca-89a5-465c-a518-6fd6bc08b3f4_613x.progressive.webp',
  'photos/d84153b7-5e6b-4463-a742-81f60ac386bd_c08ecd3b-cb37-4ba1-9c6f-4ba95df546d8_613x.progressive.webp',
  'photos/dc62a8e4-d930-4203-9bb5-d656761cffac_613x.progressive.webp',
  'photos/dc9e956d-c325-4e6f-9f3f-9bc21527ba57_c90ff0cf-0db1-4b91-b7c3-6620a6f92428_613x.progressive.webp',
  'photos/e6f91336-3131-4b35-b38a-24aad08bf191_613x.progressive.webp',
  'photos/e769eaff-bb1d-4958-8705-56a9bde9f1f0_d496cbda-a8ab-4907-8e8f-47f42db69b82_613x.progressive.webp',
  'photos/e9aa82ca-dfd6-439e-84e4-34385ce113df_613x.progressive.webp',
  'photos/ea069e91-b625-469e-aa4b-93a9b8d33c59_90257dcd-1802-4903-a41d-bdbf8c3f8488_613x.progressive.webp',
  'photos/ed376dc8-46b3-4e17-86c0-61c6c13cbb90_613x.progressive.webp',
  'photos/ed585e7d-bdf1-46a1-a4b5-e2b875524b8a_bbf67771-0844-48ac-980a-fa191093fe0f_613x.progressive.webp',
  'photos/ee28188e-70cc-4c52-b1be-c60dec6259b0_6e820534-57c6-404b-9cee-815180ab34a8_613x.progressive.webp',
  'photos/eee5e2e0-8ee6-446c-ae76-00f8f45a3455_613x.progressive.webp',
  'photos/f0bdb8da-13dd-4e1c-89a5-353e459c79ed_613x.progressive.webp',
  'photos/f928298e-d843-47c2-9234-8f78db4c7a17_33060891-d505-4c66-8703-983e3c4c7036_613x.progressive.webp',
  'photos/f9499657-83e7-45fa-9533-9c1d84a8da5f_11515b35-483c-401a-92d8-d1d951da6416_613x.progressive.webp',
  'photos/fcc16a05-17e2-426f-99d5-65b9f5602737_613x.progressive.webp',
  'photos/fe18a489-ee09-4bb4-98ca-96ba59a8cf2a_3bf2ce05-8628-403d-bf93-43c8c62ce83e_613x.progressive.webp'
];

/* ── PRODUCT GENERATOR ── */
const RAW_PRODUCTS = [
  {brand:'Dior',name:'Sauvage EDP',desc:'Bold fresh woods & bergamot',price:8500,orig:9800,badge:'bestseller',gender:'him',type:'designer',notes:'fresh',inStock:true},
  {brand:'Dior',name:'Sauvage Elixir',desc:'Rich spices & smoky amber',price:11200,orig:0,badge:'new',gender:'him',type:'designer',notes:'oriental',inStock:true},
  {brand:'Dior',name:'Miss Dior Blooming',desc:'Rose, peony & sweet musk',price:9500,orig:10800,badge:'',gender:'her',type:'designer',notes:'floral',inStock:true},
  {brand:'Dior',name:'J\'adore EDP',desc:'Floral bouquet of ylang-ylang',price:10200,orig:0,badge:'bestseller',gender:'her',type:'designer',notes:'floral',inStock:true},
  {brand:'Dior',name:'Eau Sauvage',desc:'Classic citrus & aromatic',price:7800,orig:0,badge:'',gender:'unisex',type:'designer',notes:'fresh',inStock:true},
  {brand:'Dior',name:'Homme Intense',desc:'Iris, leather & cedar',price:9200,orig:10500,badge:'sale',gender:'him',type:'designer',notes:'woody',inStock:true},
  {brand:'Chanel',name:'Bleu de Chanel EDP',desc:'Aromatic fresh & warm woods',price:9800,orig:11000,badge:'bestseller',gender:'him',type:'designer',notes:'woody',inStock:true},
  {brand:'Chanel',name:'No. 5 EDP',desc:'Classic floral aldehyde',price:12500,orig:0,badge:'bestseller',gender:'her',type:'designer',notes:'floral',inStock:true},
  {brand:'Chanel',name:'Coco Mademoiselle',desc:'Elegant oriental floral',price:10500,orig:12000,badge:'',gender:'her',type:'designer',notes:'oriental',inStock:true},
  {brand:'Chanel',name:'Chance Eau Tendre',desc:'Light fresh & floral',price:9200,orig:10200,badge:'sale',gender:'her',type:'designer',notes:'fresh',inStock:true},
  {brand:'Chanel',name:'Allure Homme Sport',desc:'Fresh citrus & lavender',price:8800,orig:0,badge:'',gender:'him',type:'designer',notes:'fresh',inStock:true},
  {brand:'Chanel',name:'Gabrielle EDP',desc:'Modern white floral blend',price:10000,orig:11500,badge:'new',gender:'her',type:'designer',notes:'floral',inStock:true},
  {brand:'Tom Ford',name:'Black Orchid',desc:'Dark luxurious & sensual',price:14200,orig:0,badge:'niche',gender:'unisex',type:'niche',notes:'oriental',inStock:true},
  {brand:'Tom Ford',name:'Noir de Noir',desc:'Rose, oud & dark truffle',price:16800,orig:0,badge:'premium',gender:'unisex',type:'niche',notes:'oriental',inStock:true},
  {brand:'Tom Ford',name:'Beau de Jour',desc:'Lavender, herbs & woody musk',price:12900,orig:0,badge:'',gender:'him',type:'niche',notes:'woody',inStock:true},
  {brand:'Tom Ford',name:'Lost Cherry',desc:'Cherry, rum & tobacco rose',price:18500,orig:0,badge:'niche',gender:'unisex',type:'niche',notes:'gourmand',inStock:true},
  {brand:'Tom Ford',name:'Tobacco Vanille',desc:'Tobacco, vanilla & spice',price:17200,orig:0,badge:'bestseller',gender:'unisex',type:'niche',notes:'gourmand',inStock:false},
  {brand:'Tom Ford',name:'Oud Wood',desc:'Rare oud & sandalwood',price:19500,orig:0,badge:'premium',gender:'unisex',type:'niche',notes:'woody',inStock:true},
  {brand:'Guerlain',name:'Mon Guerlain EDP',desc:'Lavender, almond & vanilla',price:8800,orig:9800,badge:'new',gender:'her',type:'designer',notes:'oriental',inStock:true},
  {brand:'Guerlain',name:'Habit Rouge EDP',desc:'Oriental, spicy masterpiece',price:8500,orig:9500,badge:'',gender:'him',type:'designer',notes:'oriental',inStock:true},
  {brand:'Guerlain',name:'Aqua Allegoria',desc:'Light fresh & citrus-floral',price:6200,orig:7000,badge:'',gender:'unisex',type:'designer',notes:'fresh',inStock:true},
  {brand:'Guerlain',name:'Shalimar EDP',desc:'Bergamot, iris & vanilla',price:9200,orig:0,badge:'bestseller',gender:'her',type:'designer',notes:'oriental',inStock:true},
  {brand:'Versace',name:'Eros EDP',desc:'Mint, vanilla & tonka',price:7500,orig:8500,badge:'',gender:'him',type:'designer',notes:'fresh',inStock:true},
  {brand:'Versace',name:'Eros Energy',desc:'Fresh citrus burst & woods',price:6800,orig:9000,badge:'sale',gender:'him',type:'designer',notes:'fresh',inStock:true},
  {brand:'Versace',name:'Bright Crystal',desc:'Fruity & fresh floral',price:7200,orig:8200,badge:'',gender:'her',type:'designer',notes:'fresh',inStock:true},
  {brand:'Versace',name:'Dylan Blue EDP',desc:'Violet leaf & aquatic notes',price:7800,orig:9000,badge:'sale',gender:'him',type:'designer',notes:'fresh',inStock:true},
  {brand:'Versace',name:'Yellow Diamond',desc:'Citrus zest & fresh florals',price:7000,orig:8000,badge:'',gender:'her',type:'designer',notes:'floral',inStock:true},
  {brand:'Prada',name:'L\'Homme EDP',desc:'Iris, amber & cedarwood',price:8900,orig:10200,badge:'',gender:'him',type:'designer',notes:'woody',inStock:true},
  {brand:'Prada',name:'Candy EDP',desc:'Caramel, musk & benzoin',price:8500,orig:9600,badge:'bestseller',gender:'her',type:'designer',notes:'gourmand',inStock:true},
  {brand:'Prada',name:'Infusion d\'Iris',desc:'Iris, vetiver & cedar',price:9800,orig:0,badge:'',gender:'unisex',type:'niche',notes:'floral',inStock:true},
  {brand:'Armani',name:'Code Parfum',desc:'Tonka bean, violet & tobacco',price:9400,orig:0,badge:'',gender:'him',type:'designer',notes:'oriental',inStock:true},
  {brand:'Armani',name:'Si Passione',desc:'Rose, cassis & patchouli',price:9000,orig:10200,badge:'new',gender:'her',type:'designer',notes:'floral',inStock:true},
  {brand:'Armani',name:'Acqua di Giò Parfum',desc:'Marine, patchouli & incense',price:8600,orig:9800,badge:'bestseller',gender:'him',type:'designer',notes:'fresh',inStock:true},
  {brand:'YSL',name:'L\'Homme Le Parfum',desc:'Ginger, basil & cedarwood',price:10500,orig:0,badge:'',gender:'him',type:'designer',notes:'woody',inStock:true},
  {brand:'YSL',name:'Libre EDP',desc:'Lavender, musk & vanilla',price:10800,orig:12000,badge:'new',gender:'her',type:'designer',notes:'floral',inStock:true},
  {brand:'YSL',name:'Black Opium',desc:'Coffee, vanilla & white flowers',price:9200,orig:10500,badge:'bestseller',gender:'her',type:'designer',notes:'gourmand',inStock:true},
  {brand:'YSL',name:'Mon Paris EDP',desc:'Strawberry, jasmine & patchouli',price:9000,orig:10200,badge:'sale',gender:'her',type:'designer',notes:'floral',inStock:true},
  {brand:'Kilian',name:'Angels\' Share',desc:'Cognac, cinnamon & vanilla',price:28000,orig:0,badge:'premium',gender:'unisex',type:'niche',notes:'gourmand',inStock:true},
  {brand:'Kilian',name:'Good Girl Gone Bad',desc:'Florals with a twist',price:26000,orig:0,badge:'niche',gender:'her',type:'niche',notes:'floral',inStock:true},
  {brand:'Kilian',name:'Roses on Ice',desc:'Turkish rose & peppermint',price:24500,orig:0,badge:'new',gender:'unisex',type:'niche',notes:'floral',inStock:true},
  {brand:'Amouage',name:'Interlude Black Iris',desc:'Iris, oud & smoky amber',price:22500,orig:0,badge:'premium',gender:'him',type:'niche',notes:'oriental',inStock:true},
  {brand:'Amouage',name:'Reflection Man',desc:'Neroli, rosewood & musk',price:21000,orig:0,badge:'niche',gender:'him',type:'niche',notes:'floral',inStock:true},
  {brand:'Amouage',name:'Beloved Woman',desc:'Jasmine, iris & sandalwood',price:23000,orig:0,badge:'premium',gender:'her',type:'niche',notes:'floral',inStock:false},
  {brand:'Byredo',name:'Bal d\'Afrique',desc:'Bergamot, violet & neroli',price:18500,orig:0,badge:'niche',gender:'unisex',type:'niche',notes:'floral',inStock:true},
  {brand:'Byredo',name:'Mojave Ghost',desc:'Magnolia, ambrette & sandalwood',price:17800,orig:0,badge:'',gender:'unisex',type:'niche',notes:'woody',inStock:true},
  {brand:'Byredo',name:'Gypsy Water',desc:'Pine needles, bergamot & vanilla',price:16500,orig:0,badge:'new',gender:'unisex',type:'niche',notes:'woody',inStock:true},
  {brand:'Creed',name:'Aventus',desc:'Pineapple, birch & musk',price:32000,orig:0,badge:'premium',gender:'him',type:'niche',notes:'fresh',inStock:true},
  {brand:'Creed',name:'Green Irish Tweed',desc:'Lemon verbena & sandalwood',price:28500,orig:0,badge:'niche',gender:'him',type:'niche',notes:'fresh',inStock:true},
  {brand:'Creed',name:'Silver Mountain Water',desc:'Green tea, galbanum & musk',price:27000,orig:0,badge:'',gender:'unisex',type:'niche',notes:'fresh',inStock:true},
  {brand:'Creed',name:'Love in White',desc:'Iris, rice & sandalwood',price:29500,orig:0,badge:'premium',gender:'her',type:'niche',notes:'floral',inStock:false},
  {brand:'Rasasi',name:'Hawas Ice',desc:'Cool aquatic & fresh woods',price:3200,orig:4500,badge:'sale',gender:'him',type:'designer',notes:'fresh',inStock:true},
  {brand:'Rasasi',name:'La Yuqawam',desc:'Rose, oud & ambergris',price:4500,orig:0,badge:'',gender:'unisex',type:'designer',notes:'oriental',inStock:true},
  {brand:'Rasasi',name:'Dhan Al Oudh',desc:'Rich oud & spicy oriental',price:5200,orig:6000,badge:'sale',gender:'unisex',type:'designer',notes:'oriental',inStock:true},
  {brand:'Viktor & Rolf',name:'Spicebomb EDP',desc:'Cayenne, cinnamon & tobacco',price:7800,orig:10200,badge:'sale',gender:'him',type:'designer',notes:'oriental',inStock:true},
  {brand:'Viktor & Rolf',name:'Flowerbomb',desc:'Jasmine, rose & patchouli',price:9200,orig:10800,badge:'bestseller',gender:'her',type:'designer',notes:'floral',inStock:true},
  {brand:'Viktor & Rolf',name:'Good Fortune EDP',desc:'Dark rose & vetiver woods',price:9800,orig:0,badge:'new',gender:'her',type:'designer',notes:'floral',inStock:true},
  {brand:'Dolce & Gabbana',name:'The One EDP',desc:'Amber, tobacco & mandarin',price:8200,orig:9200,badge:'',gender:'him',type:'designer',notes:'oriental',inStock:true},
  {brand:'Dolce & Gabbana',name:'Light Blue EDT',desc:'Citrus, apple & bamboo',price:6800,orig:7800,badge:'sale',gender:'her',type:'designer',notes:'fresh',inStock:true},
  {brand:'Dolce & Gabbana',name:'K EDP',desc:'Iris, cedar & amber',price:7500,orig:8500,badge:'',gender:'him',type:'designer',notes:'woody',inStock:true},
  {brand:'Lancôme',name:'La Vie Est Belle',desc:'Iris, praline & sweet musk',price:9800,orig:11200,badge:'bestseller',gender:'her',type:'designer',notes:'gourmand',inStock:true},
  {brand:'Lancôme',name:'Idôle EDP',desc:'Rose, jasmine & musk',price:9200,orig:10500,badge:'new',gender:'her',type:'designer',notes:'floral',inStock:true},
  {brand:'Lancôme',name:'Trésor',desc:'Rose, apricot & iris',price:8500,orig:9800,badge:'',gender:'her',type:'designer',notes:'floral',inStock:true},
  {brand:'Carolina Herrera',name:'Good Girl',desc:'Jasmine, tonka & cacao',price:9200,orig:12000,badge:'sale',gender:'her',type:'designer',notes:'oriental',inStock:true},
  {brand:'Carolina Herrera',name:'Bad Boy',desc:'Iris, sage & cedarwood',price:8800,orig:0,badge:'new',gender:'him',type:'designer',notes:'woody',inStock:true},
  {brand:'Ariana Grande',name:'Cloud EDP',desc:'Coconut, praline & soft musk',price:4200,orig:5800,badge:'sale',gender:'her',type:'designer',notes:'gourmand',inStock:true},
  {brand:'Ariana Grande',name:'Thank U Next',desc:'White pear, coconut & musk',price:4500,orig:5500,badge:'',gender:'her',type:'designer',notes:'fresh',inStock:true},
  {brand:'Valentino',name:'Born In Roma',desc:'Roman geranium & vetiver',price:9500,orig:11000,badge:'',gender:'him',type:'designer',notes:'woody',inStock:true},
  {brand:'Valentino',name:'Donna Born in Roma',desc:'Jasmine, blackcurrant & musk',price:9800,orig:11200,badge:'new',gender:'her',type:'designer',notes:'floral',inStock:true},
  {brand:'Burberry',name:'Hero EDP',desc:'Juniper, cedar & vetiver',price:7800,orig:9000,badge:'',gender:'him',type:'designer',notes:'woody',inStock:true},
  {brand:'Burberry',name:'Her EDP',desc:'Blackcurrant, jasmine & vanilla',price:7500,orig:8800,badge:'sale',gender:'her',type:'designer',notes:'floral',inStock:true},
  {brand:'Givenchy',name:'Gentleman Boisée',desc:'Iris, cedar & vetiver',price:8200,orig:9500,badge:'',gender:'him',type:'designer',notes:'woody',inStock:true},
  {brand:'Givenchy',name:'L\'Interdit EDP',desc:'White flowers & patchouli',price:8800,orig:10200,badge:'bestseller',gender:'her',type:'designer',notes:'floral',inStock:true},
  {brand:'Jean Paul Gaultier',name:'Le Male Le Parfum',desc:'Lavender, mint & vanilla',price:7200,orig:8500,badge:'',gender:'him',type:'designer',notes:'oriental',inStock:true},
  {brand:'Jean Paul Gaultier',name:'Scandal EDP',desc:'Honey, jasmine & patchouli',price:7500,orig:8800,badge:'sale',gender:'her',type:'designer',notes:'oriental',inStock:true},
  {brand:'Parfums de Marly',name:'Layton',desc:'Apple, lavender & vanilla',price:15200,orig:0,badge:'premium',gender:'unisex',type:'niche',notes:'oriental',inStock:true},
  {brand:'Parfums de Marly',name:'Pegasus',desc:'Almond, heliotrope & musk',price:14800,orig:0,badge:'niche',gender:'him',type:'niche',notes:'gourmand',inStock:true},
  {brand:'Parfums de Marly',name:'Delina',desc:'Rhubarb, rose & musk',price:16500,orig:0,badge:'bestseller',gender:'her',type:'niche',notes:'floral',inStock:true},
  {brand:'Parfums de Marly',name:'Herod',desc:'Tobacco, vanilla & cinnamon',price:14200,orig:0,badge:'',gender:'him',type:'niche',notes:'oriental',inStock:false},
  {brand:'Narciso Rodriguez',name:'For Her EDP',desc:'Musk, rose & amber',price:8200,orig:9500,badge:'',gender:'her',type:'designer',notes:'floral',inStock:true},
  {brand:'Narciso Rodriguez',name:'For Him EDP',desc:'Musk, ambrette & neroli',price:7800,orig:9000,badge:'',gender:'him',type:'designer',notes:'woody',inStock:true},
  {brand:'Hugo Boss',name:'Boss Bottled EDP',desc:'Apple, cinnamon & sandalwood',price:6500,orig:7800,badge:'sale',gender:'him',type:'designer',notes:'woody',inStock:true},
  {brand:'Hugo Boss',name:'Alive EDP',desc:'Apple, rose & patchouli',price:6200,orig:7500,badge:'',gender:'her',type:'designer',notes:'floral',inStock:true},
  {brand:'Hermès',name:'Twilly d\'Hermès',desc:'Ginger, tuberose & sandalwood',price:11500,orig:0,badge:'new',gender:'her',type:'designer',notes:'floral',inStock:true},
  {brand:'Hermès',name:'H24 EDP',desc:'Sage, narcissus & cedar',price:10800,orig:0,badge:'',gender:'him',type:'designer',notes:'fresh',inStock:true},
  {brand:'Hermès',name:'Terre d\'Hermès Parfum',desc:'Orange, pepper & flint',price:12200,orig:0,badge:'bestseller',gender:'him',type:'designer',notes:'woody',inStock:true},
  {brand:'Mancera',name:'Roses Vanille',desc:'Rose, musk & vanilla',price:9500,orig:0,badge:'niche',gender:'unisex',type:'niche',notes:'floral',inStock:true},
  {brand:'Mancera',name:'Cedrat Boise',desc:'Bergamot, cedar & patchouli',price:8800,orig:0,badge:'',gender:'unisex',type:'niche',notes:'woody',inStock:true},
  {brand:'Nishane',name:'Hacivat',desc:'Pineapple, bergamot & oakmoss',price:13500,orig:0,badge:'niche',gender:'unisex',type:'niche',notes:'woody',inStock:true},
  {brand:'Nishane',name:'Ani',desc:'Bergamot, rose & amber',price:14800,orig:0,badge:'premium',gender:'unisex',type:'niche',notes:'oriental',inStock:true},
  {brand:'Initio',name:'Oud for Greatness',desc:'Oud, pepper & patchouli',price:24000,orig:0,badge:'premium',gender:'unisex',type:'niche',notes:'oriental',inStock:true},
  {brand:'Initio',name:'Psychedelic Love',desc:'Rose, musk & birch',price:22500,orig:0,badge:'niche',gender:'unisex',type:'niche',notes:'floral',inStock:false},
  {brand:'Acqua di Parma',name:'Colonia Futura',desc:'Bergamot, citrus & vetiver',price:10200,orig:0,badge:'',gender:'unisex',type:'designer',notes:'citrus',inStock:true},
  {brand:'Acqua di Parma',name:'Blu Mediterraneo',desc:'Cedar, orange & rosemary',price:9800,orig:0,badge:'new',gender:'unisex',type:'designer',notes:'citrus',inStock:true},
  {brand:'Jo Malone',name:'Peony & Blush Suede',desc:'Peony, apple & suede',price:11500,orig:0,badge:'bestseller',gender:'unisex',type:'niche',notes:'floral',inStock:true},
  {brand:'Jo Malone',name:'Wood Sage & Sea Salt',desc:'Ambrette, sage & sea salt',price:10800,orig:0,badge:'',gender:'unisex',type:'niche',notes:'fresh',inStock:true},
  {brand:'Jo Malone',name:'Oud & Bergamot',desc:'Oud, bergamot & vetiver',price:12000,orig:0,badge:'niche',gender:'unisex',type:'niche',notes:'woody',inStock:true},
  {brand:'Montale',name:'Intense Cafe',desc:'Coffee, rose & musk',price:7800,orig:0,badge:'',gender:'unisex',type:'niche',notes:'gourmand',inStock:true},
  {brand:'Montale',name:'Roses Musk',desc:'Rose, amber & musk',price:7500,orig:0,badge:'bestseller',gender:'her',type:'niche',notes:'floral',inStock:true},
  {brand:'Atelier Cologne',name:'Oolang Infini',desc:'Oolong, pepper & musk',price:8500,orig:0,badge:'niche',gender:'unisex',type:'niche',notes:'woody',inStock:true},
  {brand:'Diptyque',name:'Philosykos EDP',desc:'Fig tree, fig leaf & cream',price:12500,orig:0,badge:'',gender:'unisex',type:'niche',notes:'fresh',inStock:true},
  {brand:'Diptyque',name:'Eau Duelle',desc:'Vanilla, cardamom & myrrh',price:11800,orig:0,badge:'niche',gender:'unisex',type:'niche',notes:'oriental',inStock:true},
  {brand:'Maison Margiela',name:'Replica Beach Walk',desc:'Bergamot, coconut & cedar',price:9800,orig:0,badge:'bestseller',gender:'unisex',type:'niche',notes:'fresh',inStock:true},
  {brand:'Maison Margiela',name:'Replica Flower Market',desc:'Roses, freesia & musk',price:9500,orig:0,badge:'',gender:'unisex',type:'niche',notes:'floral',inStock:true},
  {brand:'Zara',name:'Tobacco Collection Rouge',desc:'Tobacco, amber & musk',price:1800,orig:2200,badge:'sale',gender:'unisex',type:'designer',notes:'oriental',inStock:true},
  {brand:'Zara',name:'Gardenia',desc:'Gardenia, musk & white rose',price:1500,orig:0,badge:'new',gender:'her',type:'designer',notes:'floral',inStock:true},
  {brand:'Lattafa',name:'Asad EDP',desc:'Bergamot, oud & vanilla',price:3800,orig:4500,badge:'sale',gender:'him',type:'designer',notes:'oriental',inStock:true},
  {brand:'Lattafa',name:'Raghba',desc:'Oud, amber & warm vanilla',price:2800,orig:3500,badge:'bestseller',gender:'unisex',type:'designer',notes:'oriental',inStock:true},
  {brand:'Lattafa',name:'Yara',desc:'Fruity floral & musk',price:3200,orig:0,badge:'new',gender:'her',type:'designer',notes:'floral',inStock:true},
  {brand:'Ajmal',name:'Wisal',desc:'Ambergris, rose & musk',price:4200,orig:5000,badge:'',gender:'her',type:'designer',notes:'floral',inStock:true},
  {brand:'Ajmal',name:'Amber Wood',desc:'Amber, oud & sandalwood',price:4800,orig:0,badge:'',gender:'unisex',type:'designer',notes:'woody',inStock:true},
  {brand:'Swiss Arabian',name:'Shaghaf Oud Aswad',desc:'Black oud, amber & musk',price:5500,orig:6500,badge:'sale',gender:'unisex',type:'designer',notes:'oriental',inStock:true},
  {brand:'Swiss Arabian',name:'Layali Rouge',desc:'Rose, jasmine & patchouli',price:4200,orig:0,badge:'',gender:'her',type:'designer',notes:'floral',inStock:true},
  {brand:'Al-Rehab',name:'Silver EDP',desc:'Fresh citrus & clean musk',price:1200,orig:0,badge:'',gender:'unisex',type:'designer',notes:'fresh',inStock:true},
  {brand:'Al-Rehab',name:'Red Roses',desc:'Rose, cedar & amber',price:1400,orig:1800,badge:'sale',gender:'her',type:'designer',notes:'floral',inStock:true},
  {brand:'Paris Bleu',name:'Oud Intense',desc:'Oud, sandalwood & amber',price:2500,orig:3200,badge:'sale',gender:'unisex',type:'designer',notes:'woody',inStock:true},
  {brand:'Zimaya',name:'Hob Al Khaleej',desc:'Rose, oud & sandalwood',price:3600,orig:0,badge:'niche',gender:'unisex',type:'designer',notes:'oriental',inStock:true},
  {brand:'Zimaya',name:'Nabeel Gold',desc:'Amber, musk & bergamot',price:3200,orig:4000,badge:'sale',gender:'unisex',type:'designer',notes:'oriental',inStock:true},
  {brand:'Giorgio Armani',name:'Sì EDP Intense',desc:'Rose, blackcurrant & vanilla',price:9800,orig:11200,badge:'',gender:'her',type:'designer',notes:'oriental',inStock:true},
  {brand:'Issey Miyake',name:'L\'Eau d\'Issey',desc:'Water lily, cyclamen & wood',price:6800,orig:8000,badge:'',gender:'unisex',type:'designer',notes:'fresh',inStock:true},
  {brand:'Bulgari',name:'Man in Black',desc:'Rum, leather & benzoin',price:7800,orig:9000,badge:'sale',gender:'him',type:'designer',notes:'oriental',inStock:true},
  {brand:'Bulgari',name:'Goldea Roma',desc:'Tuberose, sandalwood & musk',price:7200,orig:8500,badge:'',gender:'her',type:'designer',notes:'floral',inStock:true},
  {brand:'Calvin Klein',name:'Eternity EDP',desc:'Sandalwood, iris & amber',price:6200,orig:7500,badge:'',gender:'unisex',type:'designer',notes:'woody',inStock:true},
  {brand:'Calvin Klein',name:'Obsessed EDP',desc:'Driftwood, violet & amber',price:5800,orig:7000,badge:'sale',gender:'her',type:'designer',notes:'oriental',inStock:true},
  {brand:'Lacoste',name:'L.12.12 Blanc',desc:'Citrus, cotton & cedar',price:5500,orig:6500,badge:'',gender:'him',type:'designer',notes:'fresh',inStock:true},
  {brand:'Davidoff',name:'Cool Water EDP',desc:'Aquatic, lavender & cedarwood',price:5200,orig:6200,badge:'sale',gender:'him',type:'designer',notes:'fresh',inStock:true},
  {brand:'Dunhill',name:'Icon Racing',desc:'Green apple, lavender & amber',price:5800,orig:7000,badge:'',gender:'him',type:'designer',notes:'fresh',inStock:true},
  {brand:'Mont Blanc',name:'Explorer EDP',desc:'Bergamot, Orris & vetiver',price:6500,orig:7800,badge:'',gender:'him',type:'designer',notes:'woody',inStock:true},
  {brand:'Azzaro',name:'Wanted EDP',desc:'Lemon, ginger & cedarwood',price:6000,orig:7200,badge:'sale',gender:'him',type:'designer',notes:'fresh',inStock:true},
  {brand:'Coach',name:'Floral EDP',desc:'Tea rose, gardenia & musk',price:6800,orig:8000,badge:'',gender:'her',type:'designer',notes:'floral',inStock:true},
  {brand:'Michael Kors',name:'Gorgeous! EDP',desc:'White flowers, cardamom & amber',price:7200,orig:8500,badge:'new',gender:'her',type:'designer',notes:'floral',inStock:true},
  {brand:'Elie Saab',name:'Le Parfum EDP',desc:'Jasmine, orange blossom & patchouli',price:8200,orig:9500,badge:'bestseller',gender:'her',type:'designer',notes:'floral',inStock:true},
  {brand:'Roberto Cavalli',name:'Just Cavalli',desc:'Red berries, rose & amber',price:5500,orig:6800,badge:'sale',gender:'her',type:'designer',notes:'floral',inStock:true},
  {brand:'Trussardi',name:'Riflesso EDP',desc:'Mint, hemp & cedar',price:5800,orig:0,badge:'',gender:'him',type:'designer',notes:'fresh',inStock:true},
  {brand:'Chopard',name:'Oud Malaki',desc:'Oud, amber & precious woods',price:6800,orig:8000,badge:'',gender:'unisex',type:'designer',notes:'oriental',inStock:true},
  {brand:'Ormonde Jayne',name:'Isfarkand',desc:'Bergamot, cardamom & vetiver',price:15500,orig:0,badge:'niche',gender:'unisex',type:'niche',notes:'woody',inStock:false},
  {brand:'Frederic Malle',name:'Portrait of a Lady',desc:'Rose, patchouli & incense',price:19800,orig:0,badge:'premium',gender:'her',type:'niche',notes:'oriental',inStock:true},
  {brand:'Frederic Malle',name:'Musc Ravageur',desc:'Vanilla, amber & musk',price:18500,orig:0,badge:'niche',gender:'unisex',type:'niche',notes:'oriental',inStock:true},
  {brand:'Juliette Has a Gun',name:'Not a Perfume',desc:'Pure ambrette, a single molecule',price:9500,orig:0,badge:'niche',gender:'unisex',type:'niche',notes:'fresh',inStock:true},
  {brand:'Xerjoff',name:'Naxos EDP',desc:'Tobacco, honey & lavender',price:22000,orig:0,badge:'premium',gender:'unisex',type:'niche',notes:'oriental',inStock:true},
  {brand:'Xerjoff',name:'Erba Pura',desc:'Citrus, musk & white musk',price:18500,orig:0,badge:'niche',gender:'unisex',type:'niche',notes:'fresh',inStock:true},
];

/* ── Generate 360 products (9 pages × 40) ── */
const BRANDS_EXTRA = [
  {brand:'Dior',name:'Poison Girl',desc:'Rose, bitter almond & vanilla',gender:'her',type:'designer',notes:'oriental',price:9200,orig:10500,badge:'',inStock:true},
  {brand:'Chanel',name:'Jersey EDP',desc:'Lavender, vanilla & musk',gender:'unisex',type:'niche',notes:'floral',price:13500,orig:0,badge:'niche',inStock:true},
  {brand:'Tom Ford',name:'Soleil Blanc',desc:'Sandalwood, bergamot & ylang',gender:'unisex',type:'niche',notes:'floral',price:17500,orig:0,badge:'premium',inStock:true},
  {brand:'Guerlain',name:'Vetiver EDP',desc:'Tobacco, vetiver & spice',gender:'him',type:'designer',notes:'woody',price:8200,orig:9500,badge:'',inStock:true},
  {brand:'Versace',name:'Pour Homme EDP',desc:'Citrus, neroli & cedar',gender:'him',type:'designer',notes:'fresh',price:7000,orig:8200,badge:'sale',inStock:true},
  {brand:'Creed',name:'Viking',desc:'Bergamot, lavandin & cedar',gender:'him',type:'niche',notes:'fresh',price:30000,orig:0,badge:'premium',inStock:true},
  {brand:'Amouage',name:'Guidance Man',desc:'Bergamot, leather & oud',gender:'him',type:'niche',notes:'oriental',price:22000,orig:0,badge:'new',inStock:true},
  {brand:'Parfums de Marly',name:'Greenley',desc:'Grapefruit, lily & vetiver',gender:'unisex',type:'niche',notes:'fresh',price:13800,orig:0,badge:'niche',inStock:true},
  {brand:'Mancera',name:'French Leather',desc:'Saffron, rose & leather',gender:'unisex',type:'niche',notes:'oriental',price:8200,orig:0,badge:'',inStock:true},
  {brand:'Maison Margiela',name:'Replica Jazz Club',desc:'Rum, tobacco & vanilla',gender:'unisex',type:'niche',notes:'gourmand',price:9800,orig:0,badge:'bestseller',inStock:true},
  {brand:'Jo Malone',name:'Lime Basil & Mandarin',desc:'Lime, basil & white thyme',gender:'unisex',type:'niche',notes:'fresh',price:10500,orig:0,badge:'',inStock:true},
  {brand:'Diptyque',name:'Tam Dao EDP',desc:'Sandalwood, cypress & musk',gender:'unisex',type:'niche',notes:'woody',price:12000,orig:0,badge:'',inStock:true},
  {brand:'Byredo',name:'Super Cedar',desc:'Rose water & cedar',gender:'unisex',type:'niche',notes:'woody',price:16000,orig:0,badge:'niche',inStock:true},
  {brand:'Nishane',name:'Wulong Cha',desc:'Oolong tea, rose & amber',gender:'unisex',type:'niche',notes:'oriental',price:13500,orig:0,badge:'new',inStock:true},
  {brand:'Initio',name:'Rehab',desc:'Mint, musk & cashmeran',gender:'unisex',type:'niche',notes:'fresh',price:21000,orig:0,badge:'niche',inStock:true},
  {brand:'Montale',name:'Black Aoud',desc:'Black oud, rose & patchouli',gender:'him',type:'niche',notes:'oriental',price:8200,orig:0,badge:'',inStock:true},
  {brand:'Acqua di Parma',name:'Magnolia Nobile',desc:'Magnolia, neroli & musk',gender:'her',type:'designer',notes:'floral',price:10800,orig:0,badge:'new',inStock:true},
  {brand:'Atelier Cologne',name:'Orange Sanguine',desc:'Blood orange & vetiver',gender:'unisex',type:'niche',notes:'citrus',price:8800,orig:0,badge:'',inStock:true},
  {brand:'Elie Saab',name:'Girl of Now EDP',desc:'Mandarin, rose & musk',gender:'her',type:'designer',notes:'floral',price:7800,orig:9000,badge:'sale',inStock:true},
  {brand:'Bulgari',name:'Aqva Pour Homme',desc:'Marine, poseidon & amber',gender:'him',type:'designer',notes:'fresh',price:7000,orig:8200,badge:'',inStock:true},
  {brand:'Burberry',name:'Brit Rhythm',desc:'Thyme, lavender & oak',gender:'him',type:'designer',notes:'woody',price:6800,orig:8000,badge:'sale',inStock:true},
  {brand:'Givenchy',name:'Pi Neo',desc:'Mandarin, cinnamon & musk',gender:'him',type:'designer',notes:'oriental',price:7500,orig:8800,badge:'',inStock:true},
  {brand:'Davidoff',name:'Zino EDP',desc:'Lavender, geranium & cedar',gender:'him',type:'designer',notes:'woody',price:5800,orig:7000,badge:'sale',inStock:true},
  {brand:'Lacoste',name:'L.12.12 Rouge',desc:'Grapefruit, freesia & cedar',gender:'him',type:'designer',notes:'fresh',price:5500,orig:6800,badge:'',inStock:true},
  {brand:'Hugo Boss',name:'The Scent EDP',desc:'Ginger, maninka & vetiver',gender:'him',type:'designer',notes:'oriental',price:7200,orig:8500,badge:'bestseller',inStock:true},
  {brand:'Mont Blanc',name:'Legend EDP',desc:'Lemon, lavender & oak',gender:'him',type:'designer',notes:'woody',price:6800,orig:8000,badge:'',inStock:true},
  {brand:'Calvin Klein',name:'CK One EDT',desc:'Papaya, green tea & musk',gender:'unisex',type:'designer',notes:'fresh',price:5500,orig:6800,badge:'',inStock:true},
  {brand:'Issey Miyake',name:'A Scent',desc:'Lily of the valley & vetiver',gender:'unisex',type:'designer',notes:'fresh',price:6500,orig:7800,badge:'new',inStock:true},
  {brand:'Valentino',name:'Voce Viva EDP',desc:'Bergamot, water jasmine & musk',gender:'her',type:'designer',notes:'floral',price:9200,orig:10800,badge:'',inStock:true},
  {brand:'Jean Paul Gaultier',name:'Ultra Male EDT',desc:'Lavender, mint & vanilla',gender:'him',type:'designer',notes:'gourmand',price:7000,orig:8200,badge:'sale',inStock:true},
  {brand:'Hermès',name:'Eau des Merveilles',desc:'Star anise, amber & grey wood',gender:'her',type:'designer',notes:'oriental',price:11200,orig:0,badge:'',inStock:true},
  {brand:'Lancôme',name:'Hypnôse',desc:'Jasmine, rose & praline',gender:'her',type:'designer',notes:'oriental',price:8800,orig:10000,badge:'sale',inStock:true},
  {brand:'Narciso Rodriguez',name:'Pure Musc',desc:'Rose, musks & sandalwood',gender:'her',type:'designer',notes:'floral',price:9000,orig:10500,badge:'new',inStock:true},
  {brand:'Prada',name:'Paradoxe EDP',desc:'Amber, neroli & iris',gender:'her',type:'designer',notes:'floral',price:10200,orig:0,badge:'new',inStock:true},
  {brand:'Armani',name:'Privé Rose d\'Arabie',desc:'Rose, oud & patchouli',gender:'unisex',type:'niche',notes:'floral',price:14500,orig:0,badge:'premium',inStock:true},
  {brand:'YSL',name:'Cinema EDP',desc:'Heliotrope, jasmine & sandalwood',gender:'her',type:'designer',notes:'oriental',price:8500,orig:9800,badge:'',inStock:true},
];

/* Build master list */
function buildProducts() {
  const allRaw = [...RAW_PRODUCTS, ...BRANDS_EXTRA];
  const products = [];
  let idCounter = 1;
  while (products.length < 360) {
    const src = allRaw[products.length % allRaw.length];
    const imgIdx = products.length % PHOTOS.length;
    const suffix = products.length >= allRaw.length ? ` ${Math.floor(products.length / allRaw.length) + 1}` : '';
    products.push({
      id: idCounter++,
      brand: src.brand,
      name: src.name + suffix,
      desc: src.desc,
      price: src.price,
      orig: src.orig || 0,
      badge: src.badge,
      gender: src.gender,
      type: src.type,
      notes: src.notes,
      inStock: src.inStock,
      img: PHOTOS[imgIdx],
      popularity: Math.floor(Math.random() * 1000)
    });
  }
  return products;
}

const ALL_PRODUCTS = buildProducts();

/* ── STATE ── */
function safeJSON(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
}
function normalizeWL(raw) {
  if (Array.isArray(raw)) return raw.map(Number).filter(Number.isFinite);
  if (raw && typeof raw === 'object') return Object.keys(raw).filter(k => raw[k]).map(Number).filter(Number.isFinite);
  return [];
}
function normalizeCart(raw) {
  const byId = new Map(ALL_PRODUCTS.map(p => [p.id, p]));
  let items = [];
  if (Array.isArray(raw)) {
    items = raw.map(item => ({
      id:  Number(item?.id ?? item),
      qty: Number(item?.quantity ?? item?.qty ?? 1),
      saved: item
    }));
  } else if (raw && typeof raw === 'object') {
    items = Object.entries(raw).map(([k, v]) => ({
      id:  Number(k),
      qty: typeof v === 'object' ? Number(v?.quantity ?? v?.qty ?? 1) : Number(v),
      saved: typeof v === 'object' ? { ...v, id: Number(k) } : null
    }));
  }
  return items.map(({ id, qty, saved }) => {
    if (!Number.isFinite(id) || id <= 0 || qty <= 0) return null;
    const catalogProduct = byId.get(id);
    const savedName = saved?.name || '';
    // Use catalog product only if its name matches what was saved (same page) or nothing was saved
    if (catalogProduct && (!savedName || catalogProduct.name === savedName)) {
      return { ...catalogProduct, quantity: Math.floor(qty) };
    }
    // Fallback: use the stored product data (added from home page with different ID space)
    if (savedName) {
      return {
        id,
        brand:    saved.brand    || '',
        name:     savedName,
        desc:     saved.desc     || '',
        price:    Number(saved.priceBDT || saved.price || 0),
        orig:     0,
        badge:    saved.badge    || '',
        gender:   saved.gender   || 'unisex',
        type:     saved.type     || 'designer',
        notes:    saved.notes    || '',
        inStock:  true,
        img:      saved.img      || saved.image || '',
        quantity: Math.floor(qty)
      };
    }
    // Last resort: use catalog product even if name differs
    return catalogProduct ? { ...catalogProduct, quantity: Math.floor(qty) } : null;
  }).filter(Boolean);
}

const state = {
  filtered: [...ALL_PRODUCTS],
  page: 1,
  perPage: 40,
  cols: parseInt(localStorage.getItem('catCols') || '5', 10),
  sortBy: 'popularity',
  priceMin: 0,
  priceMax: 50000,
  brands: [],
  genders: [],
  types: [],
  notes: [],
  badges: [],
  availability: [],
  query: '',
  wishlist: normalizeWL(safeJSON('wishlist', [])),
  cart: normalizeCart(safeJSON('cart', [])),
  currency: safeJSON('currency', { code: 'BDT', symbol: '৳', rate: 1 })
};

/* ── FORMAT ── */
function fmt(price) {
  const v = Math.round(price * state.currency.rate);
  return `${state.currency.symbol} ${v.toLocaleString()}`;
}

/* ── APPLY FILTERS & SORT ── */
function applyFilters() {
  let f = ALL_PRODUCTS.filter(p => {
    if (p.price < state.priceMin || p.price > state.priceMax) return false;
    if (state.brands.length && !state.brands.includes(p.brand)) return false;
    if (state.genders.length && !state.genders.includes(p.gender)) return false;
    if (state.types.length && !state.types.includes(p.type)) return false;
    if (state.notes.length && !state.notes.includes(p.notes)) return false;
    if (state.badges.length && !state.badges.includes(p.badge)) return false;
    if (state.availability.includes('instock') && !p.inStock) return false;
    if (state.query) {
      const ql = state.query.toLowerCase();
      if (!p.name.toLowerCase().includes(ql) && !p.brand.toLowerCase().includes(ql) && !p.desc.toLowerCase().includes(ql)) return false;
    }
    return true;
  });

  f.sort((a, b) => {
    switch (state.sortBy) {
      case 'price-asc': return a.price - b.price;
      case 'price-desc': return b.price - a.price;
      case 'newest': return (b.badge === 'new' ? 1 : 0) - (a.badge === 'new' ? 1 : 0);
      case 'discount': return (b.orig - b.price) - (a.orig - a.price);
      case 'name-asc': return a.name.localeCompare(b.name);
      default: return b.popularity - a.popularity;
    }
  });

  state.filtered = f;
  state.page = 1;
  renderAll();
}

/* ── RENDER ── */
function renderAll() {
  renderProducts();
  renderPagination();
  renderBadges();
  renderActiveFilters();
  document.getElementById('productCount').textContent = state.filtered.length;
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const empty = document.getElementById('catEmpty');
  grid.style.setProperty('--cols', state.cols);

  const start = (state.page - 1) * state.perPage;
  const page = state.filtered.slice(start, start + state.perPage);

  if (!page.length) {
    grid.innerHTML = '';
    grid.style.display = 'none';
    empty.style.display = 'block';
    document.getElementById('paginationWrap').style.display = 'none';
    return;
  }

  grid.style.display = 'grid';
  empty.style.display = 'none';
  document.getElementById('paginationWrap').style.display = 'flex';

  grid.innerHTML = page.map(p => cardHTML(p)).join('');

  grid.querySelectorAll('.pcat-wish-btn').forEach(btn => {
    btn.addEventListener('click', e => { e.stopPropagation(); toggleWishlist(+btn.dataset.id); });
  });
  grid.querySelectorAll('.pcat-add-btn').forEach(btn => {
    btn.addEventListener('click', e => { e.stopPropagation(); addToCart(+btn.dataset.id); });
  });
  grid.querySelectorAll('.pcat-card').forEach(card => {
    card.addEventListener('click', e => {
      if (e.target.closest('.pcat-wish-btn') || e.target.closest('.pcat-add-btn')) return;
      openProductDetail(+card.dataset.id);
    });
  });
}

function cardHTML(p) {
  const wished = state.wishlist.includes(p.id);
  const inCart = state.cart.find(c => c.id === p.id);
  const disc = p.orig > 0 ? Math.round((1 - p.price / p.orig) * 100) : 0;
  const badgeHtml = p.badge ? `<span class="pcat-badge ${p.badge}">${p.badge === 'bestseller' ? 'Best Seller' : p.badge === 'new' ? 'New' : p.badge === 'sale' ? 'Sale' : p.badge === 'niche' ? 'Niche' : p.badge === 'premium' ? 'Premium' : p.badge === 'gift' ? 'Gift' : p.badge}</span>` : '';
  const oosHtml = !p.inStock ? `<div class="pcat-oos"><span class="pcat-oos-label">Out of Stock</span></div>` : '';
  const priceRow = `<span class="pcat-price">${fmt(p.price)}</span>${p.orig > 0 ? `<span class="pcat-orig">${fmt(p.orig)}</span><span class="pcat-save">-${disc}%</span>` : ''}`;

  return `<div class="pcat-card" data-id="${p.id}">
    <div class="pcat-img-wrap">
      <img src="${p.img}" alt="${p.brand} ${p.name}" loading="lazy">
      ${badgeHtml}
      <button class="pcat-wish-btn${wished ? ' wished' : ''}" data-id="${p.id}" title="Wishlist">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="${wished ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
      </button>
      ${oosHtml}
    </div>
    <div class="pcat-body">
      <div class="pcat-brand">${p.brand}</div>
      <div class="pcat-name">${p.name}</div>
      <div class="pcat-desc">${p.desc}</div>
      <div class="pcat-price-row">${priceRow}</div>
      <button class="pcat-add-btn${inCart ? ' added' : ''}" data-id="${p.id}"${!p.inStock ? ' disabled' : ''}>${inCart ? '✓ In Bag' : 'Add to Bag'}</button>
    </div>
  </div>`;
}

/* ── PAGINATION ── */
function renderPagination() {
  const nav = document.getElementById('pagination');
  const total = Math.ceil(state.filtered.length / state.perPage);
  if (total <= 1) { nav.innerHTML = ''; return; }

  const p = state.page;
  let html = '';

  html += `<button class="pg-btn prev-next" ${p === 1 ? 'disabled' : ''} onclick="goPage(${p-1})">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M15 18l-6-6 6-6"/></svg> Prev
  </button>`;

  const pages = buildPageList(p, total);
  pages.forEach(pg => {
    if (pg === '...') {
      html += `<span class="pg-ellipsis">···</span>`;
    } else {
      html += `<button class="pg-btn${pg === p ? ' active' : ''}" onclick="goPage(${pg})">${pg}</button>`;
    }
  });

  html += `<button class="pg-btn prev-next" ${p === total ? 'disabled' : ''} onclick="goPage(${p+1})">
    Next <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 18l6-6-6-6"/></svg>
  </button>`;

  nav.innerHTML = html;
}

function buildPageList(current, total) {
  if (total <= 9) return Array.from({length: total}, (_, i) => i + 1);
  const pages = [];
  if (current <= 4) {
    pages.push(1, 2, 3, 4, 5, '...', total - 1, total);
  } else if (current >= total - 3) {
    pages.push(1, 2, '...', total - 4, total - 3, total - 2, total - 1, total);
  } else {
    pages.push(1, '...', current - 1, current, current + 1, '...', total);
  }
  return pages;
}

function goPage(n) {
  const total = Math.ceil(state.filtered.length / state.perPage);
  if (n < 1 || n > total) return;
  state.page = n;
  renderProducts();
  renderPagination();
  window.scrollTo({ top: document.querySelector('.catalog-section').offsetTop - 80, behavior: 'smooth' });
}

/* ── WISHLIST / CART ── */
function toggleWishlist(id) {
  const idx = state.wishlist.indexOf(id);
  if (idx === -1) {
    state.wishlist.push(id);
    showToast('Added to wishlist', 'wish');
  } else {
    state.wishlist.splice(idx, 1);
    showToast('Removed from wishlist', 'remove');
  }
  localStorage.setItem('wishlist', JSON.stringify(state.wishlist));
  // Save full product data so home page can render cross-page wishlist items
  const wishData = {};
  state.wishlist.forEach(wid => {
    const wp = ALL_PRODUCTS.find(x => x.id === wid);
    if (wp) wishData[wid] = { id: wp.id, name: wp.name, brand: wp.brand, price: wp.price, img: wp.img, desc: wp.desc };
  });
  localStorage.setItem('_wishData', JSON.stringify(wishData));
  renderProducts();
  renderBadges();
  renderWishlistPanel();
}

function addToCart(id) {
  const p = ALL_PRODUCTS.find(x => x.id === id);
  if (!p || !p.inStock) return;
  const ex = state.cart.find(c => c.id === id);
  if (ex) { ex.quantity += 1; } else { state.cart.push({...p, quantity: 1}); }
  localStorage.setItem('cart', JSON.stringify(state.cart));
  showToast(`${p.name} added to bag`, 'success');
  renderProducts();
  renderBadges();
  renderCartPanel();
}

/* ── BADGES ── */
function renderBadges() {
  const wishBadge = document.getElementById('wishBadge');
  const cartBadge = document.getElementById('cartBadge');
  if (wishBadge) {
    wishBadge.textContent = state.wishlist.length;
    wishBadge.classList.toggle('visible', state.wishlist.length > 0);
  }
  if (cartBadge) {
    const total = state.cart.reduce((s, c) => s + c.quantity, 0);
    cartBadge.textContent = total;
    cartBadge.classList.toggle('visible', total > 0);
  }

  const twc = document.getElementById('tabWishCount');
  const tbc = document.getElementById('tabBagCount');
  if (twc) twc.textContent = state.wishlist.length;
  if (tbc) tbc.textContent = state.cart.reduce((s,c) => s + c.quantity, 0);
}

/* ── PANELS ── */
// openPanel replaced by openUnifiedPanel

/* ═══════════════════════════════════════
   UNIFIED PANEL (Wishlist / Account / Bag)
═══════════════════════════════════════ */
let _currentTab = 'bag';

function openUnifiedPanel(tab) {
  _currentTab = tab || 'bag';
  const overlay = document.getElementById('overlay');
  const panel   = document.getElementById('unifiedPanel');
  if (!overlay || !panel) return;
  closePanels();
  overlay.classList.add('show');
  panel.classList.add('open');
  document.body.style.overflow = 'hidden';
  switchPanelTab(_currentTab);
}

function switchPanelTab(tab) {
  _currentTab = tab;
  document.querySelectorAll('.upanel-tab').forEach(t =>
    t.classList.toggle('active', t.dataset.tab === tab)
  );
  const footer = document.getElementById('cartFooter');
  if (footer) footer.style.display = tab === 'bag' ? '' : 'none';
  if (tab === 'bag')           renderCartPanel();
  else if (tab === 'wishlist') renderWishlistPanel();
  else if (tab === 'account')  renderAccountPanel();
  else if (tab === 'notif')    renderNotificationsPanel();
}

function closePanels() {
  document.getElementById('overlay')?.classList.remove('show');
  document.getElementById('unifiedPanel')?.classList.remove('open');
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('open'));
  document.body.style.overflow = '';
}


function renderCartPanel() {
  const body = document.getElementById('upanelBody');
  const footer = document.getElementById('cartFooter');
  const totalEl = document.getElementById('cartTotal');
  if (!body) return;
  if (!state.cart.length) {
    body.innerHTML = `<div class="panel-empty"><div class="panel-empty-icon"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg></div><p class="panel-empty-text">Your bag is empty.<br>Discover our collection.</p></div>`;
    if (footer) footer.style.display = 'none';
    return;
  }
  body.innerHTML = `<div class="cart-items">${state.cart.map(c => `
    <div class="cart-item">
      <div class="cart-item-icon"><img src="${c.img}" alt="${c.name}"></div>
      <div class="cart-item-info">
        <div class="cart-item-brand">${c.brand}</div>
        <div class="cart-item-name">${c.name}</div>
        <div class="cart-qty-row">
          <button class="cart-qty-btn" onclick="changeQty(${c.id},-1)">−</button>
          <span class="cart-qty-num">${c.quantity}</span>
          <button class="cart-qty-btn" onclick="changeQty(${c.id},1)">+</button>
        </div>
      </div>
      <span class="cart-item-price">${fmt(c.price * c.quantity)}</span>
      <button class="cart-item-remove" onclick="removeFromCart(${c.id})">✕</button>
    </div>`).join('')}</div>`;
  const total = state.cart.reduce((s, c) => s + c.price * c.quantity, 0);
  if (totalEl) totalEl.textContent = fmt(total);
  if (footer) footer.style.display = 'block';
}

function changeQty(id, delta) {
  const item = state.cart.find(c => c.id === id);
  if (!item) return;
  item.quantity = Math.max(1, item.quantity + delta);
  localStorage.setItem('cart', JSON.stringify(state.cart));
  renderCartPanel();
  renderBadges();
}
function removeFromCart(id) {
  state.cart = state.cart.filter(c => c.id !== id);
  localStorage.setItem('cart', JSON.stringify(state.cart));
  renderCartPanel();
  renderBadges();
  renderProducts();
}

function renderWishlistPanel() {
  const body = document.getElementById('upanelBody');
  if (!body) return;
  const items = ALL_PRODUCTS.filter(p => state.wishlist.includes(p.id));
  if (!items.length) {
    body.innerHTML = `<div class="panel-empty"><div class="panel-empty-icon"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg></div><p class="panel-empty-text">Your wishlist is empty.</p></div>`;
    return;
  }
  body.innerHTML = `<div class="wish-items">${items.map(p => `
    <div class="wish-item">
      <div class="wish-item-icon"><img src="${p.img}" alt="${p.name}"></div>
      <div class="wish-item-info">
        <div class="wish-item-brand">${p.brand}</div>
        <div class="wish-item-name">${p.name}</div>
        <div class="wish-item-price">${fmt(p.price)}</div>
      </div>
      <button class="wish-add-btn" onclick="addToCart(${p.id});renderWishlistPanel()">Add to Bag</button>
      <button class="wish-remove-btn" onclick="toggleWishlist(${p.id})">✕</button>
    </div>`).join('')}</div>`;
}

const CAT_NOTIFS = [
  {title:'🎉 Welcome to Scentorium BD!', body:'Discover over 360 authentic luxury fragrances curated just for you.', unread:true},
  {title:'💸 Flash Sale Live Now', body:'Up to 30% off on selected designer & niche fragrances. Limited time!', unread:true},
  {title:'📦 Free Shipping Unlocked', body:'Orders above BDT 3,000 now ship free nationwide across Bangladesh.', unread:true},
  {title:'🎁 Gift Wrapping Available', body:'Every order ships in premium gift-ready packaging at no extra cost.', unread:false},
  {title:'⭐ Leave a Review, Get 20% Off', body:'Share your experience and earn an exclusive discount on your next order.', unread:false},
];

function renderNotifBadge() {
  const badge = document.getElementById('notifBadge');
  if (!badge) return;
  const read = localStorage.getItem('notifsRead') === 'true';
  const unread = read ? 0 : CAT_NOTIFS.filter(n => n.unread).length;
  badge.textContent = unread;
  badge.classList.toggle('visible', unread > 0);
}

function renderNotificationsPanel() {
  const body = document.getElementById('upanelBody');
  if (!body) return;
  const read = localStorage.getItem('notifsRead') === 'true';
  body.innerHTML = CAT_NOTIFS.map(n => {
    const isUnread = !read && n.unread;
    return `<div class="notif-item${isUnread ? ' unread' : ''}"><div class="notif-item-title">${isUnread ? '<span class="notif-dot"></span>' : ''}${n.title}</div><div class="notif-item-body">${n.body}</div></div>`;
  }).join('');
}

function renderAccountPanel() {
  const body = document.getElementById('upanelBody');
  if (!body) return;
  const profile = safeJSON('accountProfile', null);
  if (profile?.name) {
    body.innerHTML = `<div class="notif-item"><div class="notif-item-title">Signed In</div><div class="notif-item-body"><strong>${profile.name}</strong><br>${profile.email}</div></div><button class="cart-checkout-btn" onclick="logoutAccount()" style="margin-top:14px">Sign Out</button>`;
  } else {
    body.innerHTML = `<div class="panel-empty-text" style="margin-bottom:14px;font-size:.82rem;color:var(--ink-muted)">Sign in to sync your bag & wishlist.</div><input id="acctName" class="footer-nl-in" placeholder="Your name" style="margin-bottom:10px;width:100%;border-radius:10px;border-right:1.5px solid rgba(10,186,181,.22)"><input id="acctEmail" class="footer-nl-in" placeholder="Your email" style="margin-bottom:14px;width:100%;border-radius:10px;border-right:1.5px solid rgba(10,186,181,.22)"><button class="cart-checkout-btn" onclick="saveAccount()">Sign In</button>`;
  }
}
function saveAccount() {
  const name = document.getElementById('acctName')?.value.trim();
  const email = document.getElementById('acctEmail')?.value.trim();
  if (!name || !email) { showToast('Please enter name and email'); return; }
  localStorage.setItem('accountProfile', JSON.stringify({name, email}));
  renderAccountPanel();
  showToast('Welcome, ' + name + '!', 'success');
}
function logoutAccount() {
  localStorage.removeItem('accountProfile');
  renderAccountPanel();
  showToast('Signed out');
}

function openProductDetail(id) {
  const p = ALL_PRODUCTS.find(x => x.id === id);
  if (p) sessionStorage.setItem('viewProduct', JSON.stringify(p));
  window.location.href = 'product.html?id=' + id;
}

/* ── SEARCH ── */
function highlightMatch(text, query) {
  const re = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')})`, 'gi');
  return text.replace(re, '<mark style="background:rgba(10,186,181,.18);border-radius:3px;padding:0 1px">$1</mark>');
}

function setupSearch() {
  const inp = document.getElementById('srchIn');
  const drop = document.getElementById('srchDrop');
  const clearBtn = document.getElementById('srchClear');
  if (!inp) return;

  const TRENDING = ['Creed Aventus', 'Dior Sauvage', 'Tom Ford', 'Chanel No. 5', 'Mancera', 'Byredo', 'Oud Wood', 'Niche Picks'];
  let kbIdx = -1;

  function getItems() { return drop.querySelectorAll('.srch-item'); }
  function setActive(idx) {
    getItems().forEach((el, i) => el.classList.toggle('srch-kb-active', i === idx));
    kbIdx = idx;
  }

  function showTrending() {
    drop.innerHTML = `<div class="srch-trending">
      <div class="srch-trending-lbl">Trending Searches</div>
      <div class="srch-trending-tags">
        ${TRENDING.map(t => `<span class="srch-trending-tag" data-q="${t}">${t}</span>`).join('')}
      </div>
    </div>`;
    drop.querySelectorAll('.srch-trending-tag').forEach(tag => {
      tag.addEventListener('click', () => {
        inp.value = tag.dataset.q;
        inp.dispatchEvent(new Event('input'));
        inp.focus();
      });
    });
    drop.classList.add('open');
    kbIdx = -1;
  }

  function applySearchFilter(q) {
    state.query = q;
    clearAllFilters();
    state.query = q;
    applyFilters();
    inp.value = '';
    drop.classList.remove('open');
    clearBtn.classList.remove('show');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  inp.addEventListener('focus', () => {
    if (!inp.value.trim()) showTrending();
  });

  inp.addEventListener('input', () => {
    const q = inp.value.trim();
    clearBtn.classList.toggle('show', !!q);
    kbIdx = -1;
    if (!q) { showTrending(); return; }

    const ql = q.toLowerCase();
    const results = ALL_PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(ql) ||
      p.brand.toLowerCase().includes(ql) ||
      p.desc.toLowerCase().includes(ql)
    );
    const brandMatches = [...new Set(ALL_PRODUCTS.filter(p => p.brand.toLowerCase().includes(ql)).map(p => p.brand))];

    let html = '';
    if (!results.length && !brandMatches.length) {
      html = `<div class="srch-empty"><strong>No results for "${q}"</strong>Try a different name or brand</div>`;
    } else {
      if (results.length) {
        html += `<div class="srch-drop-head">Fragrances (${results.length})</div>`;
        html += results.slice(0, 6).map(p => `
          <div class="srch-item" data-id="${p.id}">
            <div class="srch-item-icon"><img src="${p.img}" alt="${p.name}" loading="lazy"></div>
            <div class="srch-item-info">
              <div class="srch-item-brand">${p.brand}</div>
              <div class="srch-item-name">${highlightMatch(p.name, q)}</div>
            </div>
            <div class="srch-item-price">${fmt(p.price)}</div>
          </div>`).join('');
      }
      if (brandMatches.length) {
        html += `<div class="srch-drop-head">Brands</div>`;
        html += brandMatches.slice(0, 3).map(b => `
          <div class="srch-item srch-brand-item" data-brand="${b}">
            <div class="srch-item-icon" style="font-size:1.1rem">🏷️</div>
            <div class="srch-item-info">
              <div class="srch-item-name">${highlightMatch(b, q)}</div>
              <div class="srch-item-brand">Browse all ${b} fragrances</div>
            </div>
            <div class="srch-item-price" style="font-size:.8rem;color:var(--tiffany)">→</div>
          </div>`).join('');
      }
      html += `<div class="srch-view-all" id="srchViewAll">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
        View all ${results.length} results for "<strong>${q}</strong>"
      </div>`;
    }
    drop.innerHTML = html;

    drop.querySelectorAll('.srch-item[data-id]').forEach(el => {
      el.addEventListener('click', () => {
        openProductDetail(parseInt(el.dataset.id));
        inp.value = ''; drop.classList.remove('open'); clearBtn.classList.remove('show');
      });
    });
    drop.querySelectorAll('.srch-brand-item').forEach(el => {
      el.addEventListener('click', () => {
        clearAllFilters();
        state.brands = [el.dataset.brand];
        const cb = document.querySelector(`[data-filter="brand"][value="${el.dataset.brand}"]`);
        if (cb) cb.checked = true;
        applyFilters();
        inp.value = ''; drop.classList.remove('open'); clearBtn.classList.remove('show');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
    document.getElementById('srchViewAll')?.addEventListener('click', () => applySearchFilter(q));

    drop.classList.add('open');
  });

  inp.addEventListener('keydown', e => {
    const items = getItems();
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(Math.min(kbIdx + 1, items.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(Math.max(kbIdx - 1, 0)); }
    else if (e.key === 'Enter') {
      if (kbIdx >= 0 && items[kbIdx]) { items[kbIdx].click(); }
      else if (inp.value.trim()) { applySearchFilter(inp.value.trim()); }
    }
    else if (e.key === 'Escape') { drop.classList.remove('open'); inp.blur(); }
  });

  clearBtn.addEventListener('click', () => {
    inp.value = ''; drop.innerHTML = ''; drop.classList.remove('open'); clearBtn.classList.remove('show'); inp.focus();
  });

  document.addEventListener('click', e => { if (!e.target.closest('.srch-center')) { drop.classList.remove('open'); } });
}

/* ── CURRENCY ── */
function setupCurrency() {
  const trigger = document.getElementById('cvTrigger');
  const drop = document.getElementById('cvDrop');
  if (!trigger) return;
  trigger.addEventListener('click', e => { e.stopPropagation(); drop.classList.toggle('open'); trigger.classList.toggle('open'); });
  document.querySelectorAll('.cv-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      state.currency = { code: btn.dataset.cv, symbol: btn.dataset.sym, rate: parseFloat(btn.dataset.rate) };
      localStorage.setItem('currency', JSON.stringify(state.currency));
      document.getElementById('cvSym').textContent = state.currency.symbol;
      document.getElementById('cvLabel').textContent = state.currency.code;
      document.querySelectorAll('.cv-opt').forEach(b => b.classList.toggle('selected', b === btn));
      drop.classList.remove('open'); trigger.classList.remove('open');
      renderAll();
    });
  });
  document.addEventListener('click', e => { if (!e.target.closest('.cv-wrap')) { drop.classList.remove('open'); trigger.classList.remove('open'); } });
  const saved = state.currency;
  document.getElementById('cvSym').textContent = saved.symbol;
  document.getElementById('cvLabel').textContent = saved.code;
  document.querySelectorAll('.cv-opt').forEach(b => b.classList.toggle('selected', b.dataset.cv === saved.code));
}

/* ── FILTER UI ── */
function setupFilters() {
  document.querySelectorAll('.fg-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target);
      if (!target) return;
      const open = target.style.display !== 'none';
      target.style.display = open ? 'none' : 'block';
      btn.classList.toggle('open', !open);
    });
  });

  document.querySelectorAll('[data-filter="brand"]').forEach(cb => {
    cb.addEventListener('change', () => {
      state.brands = [...document.querySelectorAll('[data-filter="brand"]:checked')].map(c => c.value);
      state.page = 1; applyFilters();
    });
  });

  document.querySelectorAll('[data-filter="notes"]').forEach(cb => {
    cb.addEventListener('change', () => {
      state.notes = [...document.querySelectorAll('[data-filter="notes"]:checked')].map(c => c.value);
      state.page = 1; applyFilters();
    });
  });
  document.querySelectorAll('[data-filter="badge"]').forEach(cb => {
    cb.addEventListener('change', () => {
      state.badges = [...document.querySelectorAll('[data-filter="badge"]:checked')].map(c => c.value);
      state.page = 1; applyFilters();
    });
  });
  document.querySelectorAll('[data-filter="availability"]').forEach(cb => {
    cb.addEventListener('change', () => {
      state.availability = [...document.querySelectorAll('[data-filter="availability"]:checked')].map(c => c.value);
      state.page = 1; applyFilters();
    });
  });

  document.querySelectorAll('.fg-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      const v = btn.dataset.value;
      btn.classList.toggle('active');
      if (f === 'gender') {
        state.genders = [...document.querySelectorAll('.fg-pill[data-filter="gender"].active')].map(b => b.dataset.value);
      } else if (f === 'type') {
        state.types = [...document.querySelectorAll('.fg-pill[data-filter="type"].active')].map(b => b.dataset.value);
      }
      state.page = 1; applyFilters();
    });
  });

  const minEl = document.getElementById('priceMin');
  const maxEl = document.getElementById('priceMax');
  const minDisp = document.getElementById('priceMinDisplay');
  const maxDisp = document.getElementById('priceMaxDisplay');
  const fill = document.getElementById('rangeFill');

  function updateRange() {
    let lo = parseInt(minEl.value);
    let hi = parseInt(maxEl.value);
    if (lo > hi) { [lo, hi] = [hi, lo]; }
    const pct1 = lo / 50000 * 100;
    const pct2 = hi / 50000 * 100;
    fill.style.left = pct1 + '%';
    fill.style.width = (pct2 - pct1) + '%';
    minDisp.textContent = '৳ ' + lo.toLocaleString();
    maxDisp.textContent = '৳ ' + hi.toLocaleString();
    state.priceMin = lo;
    state.priceMax = hi;
  }

  if (minEl && maxEl) {
    minEl.addEventListener('input', () => { updateRange(); state.page = 1; applyFilters(); });
    maxEl.addEventListener('input', () => { updateRange(); state.page = 1; applyFilters(); });
    updateRange();
  }

  document.getElementById('clearAllBtn')?.addEventListener('click', clearAllFilters);
}

function clearAllFilters() {
  state.brands = []; state.genders = []; state.types = []; state.notes = []; state.badges = []; state.availability = []; state.query = '';
  state.priceMin = 0; state.priceMax = 50000; state.page = 1;
  document.querySelectorAll('[data-filter="brand"]:checked,[data-filter="notes"]:checked,[data-filter="badge"]:checked,[data-filter="availability"]:checked').forEach(cb => cb.checked = false);
  document.querySelectorAll('.fg-pill.active').forEach(b => b.classList.remove('active'));
  const minEl = document.getElementById('priceMin');
  const maxEl = document.getElementById('priceMax');
  if (minEl) minEl.value = 0;
  if (maxEl) maxEl.value = 50000;
  document.getElementById('priceMinDisplay').textContent = '৳ 0';
  document.getElementById('priceMaxDisplay').textContent = '৳ 50,000';
  document.getElementById('rangeFill').style.left = '0%';
  document.getElementById('rangeFill').style.width = '100%';
  applyFilters();
}

function renderActiveFilters() {
  const wrap = document.getElementById('activeFilters');
  const chips = document.getElementById('activeFilterChips');
  if (!wrap || !chips) return;
  const active = [
    ...state.brands.map(v => ({ label: v, remove: () => { state.brands = state.brands.filter(x => x !== v); document.querySelector(`[data-filter="brand"][value="${v}"]`).checked = false; applyFilters(); } })),
    ...state.genders.map(v => ({ label: 'For ' + v, remove: () => { state.genders = state.genders.filter(x => x !== v); document.querySelector(`.fg-pill[data-filter="gender"][data-value="${v}"]`).classList.remove('active'); applyFilters(); } })),
    ...state.types.map(v => ({ label: v, remove: () => { state.types = state.types.filter(x => x !== v); document.querySelector(`.fg-pill[data-filter="type"][data-value="${v}"]`).classList.remove('active'); applyFilters(); } })),
    ...state.notes.map(v => ({ label: v, remove: () => { state.notes = state.notes.filter(x => x !== v); document.querySelector(`[data-filter="notes"][value="${v}"]`).checked = false; applyFilters(); } })),
    ...state.badges.map(v => ({ label: v, remove: () => { state.badges = state.badges.filter(x => x !== v); document.querySelector(`[data-filter="badge"][value="${v}"]`).checked = false; applyFilters(); } })),
    ...(state.availability.length ? [{ label: 'In Stock', remove: () => { state.availability = []; document.querySelector('[data-filter="availability"]').checked = false; applyFilters(); } }] : []),
  ];
  if (!active.length) { wrap.style.display = 'none'; return; }
  wrap.style.display = 'block';
  chips.innerHTML = active.map((a, i) => `<button class="active-chip" onclick="(${a.remove.toString()})()"><span>${a.label}</span><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M18 6 6 18M6 6l12 12"/></svg></button>`).join('');
}

/* ── COLUMNS TOGGLE ── */
function setupColumns() {
  document.querySelectorAll('.col-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const cols = parseInt(btn.dataset.cols, 10);
      state.cols = cols;
      localStorage.setItem('catCols', cols);
      document.querySelectorAll('.col-btn').forEach(b => b.classList.toggle('active', b === btn));
      document.getElementById('productsGrid').style.setProperty('--cols', cols);
    });
  });
  const saved = state.cols;
  document.querySelectorAll('.col-btn').forEach(b => b.classList.toggle('active', parseInt(b.dataset.cols, 10) === saved));
}

/* ── SORT ── */
function setupSort() {
  const sel = document.getElementById('sortSelect');
  if (!sel) return;
  sel.addEventListener('change', () => { state.sortBy = sel.value; state.page = 1; applyFilters(); });
}

/* ── MOBILE SIDEBAR ── */
function setupMobileSidebar() {
  const btn = document.getElementById('mobileFilterBtn');
  const sidebar = document.getElementById('catSidebar');
  const overlay = document.getElementById('sidebarOverlay');
  const closeBtn = document.getElementById('sidebarClose');
  function open() { sidebar.classList.add('open'); overlay.classList.add('show'); document.body.style.overflow = 'hidden'; }
  function close() { sidebar.classList.remove('open'); overlay.classList.remove('show'); document.body.style.overflow = ''; }
  btn?.addEventListener('click', open);
  closeBtn?.addEventListener('click', close);
  overlay?.addEventListener('click', close);
}

/* ── HEADER ACTIONS ── */
function setupHeaderActions() {
  document.getElementById('acctBtn')?.addEventListener('click', () => { renderAccountPanel(); openUnifiedPanel('account'); });
  document.getElementById('wishlistBtn')?.addEventListener('click', () => { renderWishlistPanel(); openUnifiedPanel('wishlist'); });
  document.getElementById('cartBtn')?.addEventListener('click', () => { renderCartPanel(); openUnifiedPanel('bag'); });
  document.getElementById('notifBtn')?.addEventListener('click', () => {
    localStorage.setItem('notifsRead', 'true');
    renderNotifBadge();
    openUnifiedPanel('notif');
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closePanels(); });
}

/* ── FOOTER ── */
function setupFooter() {
  const yr = document.getElementById('fyear');
  if (yr) yr.textContent = new Date().getFullYear();
  const nlBtn = document.getElementById('nlBtn');
  const nlInput = document.getElementById('nlEmail');
  nlBtn?.addEventListener('click', () => {
    const val = nlInput?.value.trim();
    if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) { showToast('Please enter a valid email'); return; }
    if (nlInput) nlInput.value = '';
    nlBtn.textContent = 'Subscribed!';
    nlBtn.style.background = '#22c55e';
    showToast('Subscribed! Check your email for the 20% off code.', 'success');
    setTimeout(() => { nlBtn.textContent = 'Subscribe'; nlBtn.style.background = ''; }, 3000);
  });
}

/* ── TOAST ── */
function showToast(msg, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const el = document.createElement('div');
  el.className = 'toast';
  const icons = { success: '✓', wish: '♥', remove: '✕' };
  el.innerHTML = `<span class="toast-icon ${type}">${icons[type] || '✓'}</span>${msg}`;
  container.appendChild(el);
  setTimeout(() => { el.classList.add('toast-out'); setTimeout(() => el.remove(), 320); }, 3000);
}

/* ── URL PARAMS ── */
function applyURLParams() {
  const p = new URLSearchParams(window.location.search);
  if (p.get('gender')) {
    const g = p.get('gender');
    state.genders = [g];
    const btn = document.querySelector(`.fg-pill[data-filter="gender"][data-value="${g}"]`);
    if (btn) btn.classList.add('active');
  }
  if (p.get('type')) {
    const t = p.get('type');
    state.types = [t];
    const btn = document.querySelector(`.fg-pill[data-filter="type"][data-value="${t}"]`);
    if (btn) btn.classList.add('active');
  }
  if (p.get('badge')) {
    const b = p.get('badge');
    state.badges = [b];
    const cb = document.querySelector(`[data-filter="badge"][value="${b}"]`);
    if (cb) cb.checked = true;
    const fg = document.getElementById('fg-avail');
    if (fg) fg.style.display = 'block';
    const toggle = document.querySelector('.fg-toggle[data-target="fg-avail"]');
    if (toggle) toggle.classList.add('open');
  }
  if (p.get('brand')) {
    const b = p.get('brand');
    state.brands = [b];
    const cb = document.querySelector(`[data-filter="brand"][value="${b}"]`);
    if (cb) { cb.checked = true; }
  }
  if (p.get('notes')) {
    const n = p.get('notes');
    state.notes = [n];
    const cb = document.querySelector(`[data-filter="notes"][value="${n}"]`);
    if (cb) cb.checked = true;
  }
  if (p.get('q')) {
    state.query = p.get('q');
    const srchIn = document.getElementById('srchIn');
    if (srchIn) srchIn.value = state.query;
  }
}

/* ── NAV LINKS: apply filter on click ── */
function setupNavFilters() {
  document.querySelectorAll('.nav-a[href*="catalog.html?"],.nav-drop-link[href*="catalog.html?"]').forEach(link => {
    link.addEventListener('click', e => {
      if (window.location.pathname.includes('catalog')) {
        e.preventDefault();
        const url = new URL(link.href, window.location.href);
        const params = url.searchParams;
        clearAllFilters();
        if (params.get('gender')) {
          const g = params.get('gender');
          state.genders = [g];
          const btn = document.querySelector(`.fg-pill[data-filter="gender"][data-value="${g}"]`);
          if (btn) btn.classList.add('active');
        }
        if (params.get('type')) {
          const t = params.get('type');
          state.types = [t];
          const btn = document.querySelector(`.fg-pill[data-filter="type"][data-value="${t}"]`);
          if (btn) btn.classList.add('active');
        }
        if (params.get('badge')) {
          const b = params.get('badge');
          state.badges = [b];
          const cb = document.querySelector(`[data-filter="badge"][value="${b}"]`);
          if (cb) cb.checked = true;
        }
        if (params.get('brand')) {
          const b = params.get('brand');
          state.brands = [b];
          const cb = document.querySelector(`[data-filter="brand"][value="${b}"]`);
          if (cb) cb.checked = true;
        }
        if (params.get('notes')) {
          const n = params.get('notes');
          state.notes = [n];
          const cb = document.querySelector(`[data-filter="notes"][value="${n}"]`);
          if (cb) cb.checked = true;
        }
        applyFilters();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });
}

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  applyURLParams();
  setupFilters();
  setupColumns();
  setupSort();
  setupMobileSidebar();
  setupSearch();
  setupCurrency();
  setupHeaderActions();
  setupFooter();
  setupNavFilters();
  applyFilters();
  renderCartPanel();
  renderWishlistPanel();
  renderAccountPanel();
  renderBadges();
  renderNotifBadge();

  // Cross-tab real-time sync via storage event
  window.addEventListener('storage', e => {
    if (e.key === 'cart') {
      state.cart = normalizeCart((() => { try { return JSON.parse(e.newValue || 'null'); } catch { return []; } })());
      renderBadges();
      renderCartPanel();
    }
    if (e.key === 'wishlist') {
      state.wishlist = normalizeWL((() => { try { return JSON.parse(e.newValue || 'null'); } catch { return []; } })());
      renderBadges();
    }
    if (e.key === 'notifsRead') {
      renderNotifBadge();
    }
  });
});
