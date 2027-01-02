/* 文法影片：課程代碼 → YouTube 網址（也可以填同一資料夾裡的 mp4 檔名）。沒有列出的課只顯示文字。 */
const VIDEOS = {
  p1: 'https://youtu.be/VzYod4HftoM', // 1. 短母音 a e i o u
  p2: 'https://youtu.be/-LdoqutovME', // 2. Magic e 與母音搭檔
  p3: 'https://youtu.be/O18eRgVxCq4', // 3. th、v、r／l 與字尾子音
  a11: 'https://youtu.be/-flJpafg8jw', // 4. be 動詞：am / is / are
  a12: 'https://youtu.be/0Np48S_VzVA', // 5. have / has 與所有格
  a13: 'https://youtu.be/DgC4hdaoi6Q', // 6. 現在簡單式：習慣與事實
  a14: 'https://youtu.be/tkLFAnFlFq0', // 7. 可數、不可數與 some / any
  a15: 'https://youtu.be/fM68rHkqF8Y', // 8. 介系詞 in / on / at
  a16: 'https://youtu.be/ueyx-wMWSxk', // 9. can 與現在進行式
  a21: 'https://youtu.be/9PFGkDrvHgY', // 10. 過去簡單式
  a22: 'https://youtu.be/17SywrMXDWI', // 11. will、be going to 與現在進行式
  a23: 'https://youtu.be/YMxeUL-kuXM', // 12. 比較級與最高級
  a24: 'https://youtu.be/TmHgH2HNUvk', // 13. 祈使句與 There is / are
  a25: 'https://youtu.be/nlv_FQ8PBm4', // 14. should、must 與 have to
  a26: 'https://youtu.be/FeWqeroYMWY', // 15. 現在完成式
  b11: 'https://youtu.be/p1p17l26Gqw', // 16. 過去進行式 vs. 過去簡單式
  b12: 'https://youtu.be/vzmKr_HRyiM', // 17. 零條件句與第一條件句
  b13: 'https://youtu.be/QwWMDRvm_fs', // 18. 關係子句 who / which / that / where
  b14: 'https://youtu.be/Pp1YnsRMDNk', // 19. 被動語態
  b15: 'https://youtu.be/ioM5Oht6Txc', // 20. 動名詞 vs. 不定詞
  b16: 'https://youtu.be/3HxMmCPHQzA', // 21. 間接問句
  b21: 'https://youtu.be/wpVAgecVmwg', // 22. 第二與第三條件句
  b22: 'https://youtu.be/cWhMSklKMws', // 23. 間接引述
  b23: 'https://youtu.be/A9tkWgHZvh0', // 24. 過去完成式與完成進行式
  b24: 'https://youtu.be/lqV4yikJPqE', // 25. 情態動詞的推測用法
  b25: 'https://youtu.be/F2d9A0eMUN4', // 26. 連接詞、介系詞與轉折副詞
  b26: 'https://youtu.be/N407iVZGU_E', // 27. 片語動詞的位置規則
  c11: 'https://youtu.be/bvxkVs4HSJ0', // 28. 否定副詞倒裝
  c12: 'https://youtu.be/OBsvPwB4OmU', // 29. wish、if only 與原形假設
  c13: 'https://youtu.be/kcXtUuwsvXU', // 30. 名詞化與語域轉換
  c14: 'https://youtu.be/_CBVnYa9GNI', // 31. 緩和語氣的工具
  c15: 'https://youtu.be/ACsF_R8MMbU', // 32. It is… that 與 What… is
  c16: 'https://youtu.be/cnvo1U-PTLE', // 33. 搭配詞：字和字的默契
};
