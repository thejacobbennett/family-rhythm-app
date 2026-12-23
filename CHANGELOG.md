# Development history

This project began as a household routine tracker and evolved through a redesigned mobile experience. Two repositories were used during development; the current application is the canonical implementation. This record preserves the original commit identifiers and messages from both repositories, rather than manufacturing or backdating commits.

## December 2026 updates

- **December 14–20:** New identity-first rhythms, recurring calendar events and date-specific changes, checklist filters and individual completion, workout notes, daily and weekly reflections, text/calendar exports, daily encouragement and scheduled notifications, and compact Today, Rhythms and Meals layouts.
- **December 20:** Consolidated the project under the canonical repository and website, retaining the surviving application's history.
- **December 21:** Renamed the surviving repository to `family-rhythm-app`, updated the widget and public project documentation. The existing Supabase project was retained.

- **December 21:** Added date-specific school and activity logs alongside individual check-offs, included them in checklist exports, and made Today progress filters collapsed by default in both layouts.

- **December 23:** Added right-swipe removal actions on habit rows, with confirmation, date-versus-recurring scope, and Undo.

## Commit archive

Earlier entries were retrieved from GitHub before repository consolidation; subsequent current-track commits are recorded below. Original hashes are retained for provenance; links to the retired repository may stop working after deletion. This archive is documentation, not a merged Git ancestry.

| Date (UTC) | Development track | Original commit | Change |
| --- | --- | --- | --- |
| 2026-12-20 | Current | `142b94473588f354d210a6648a982661ea58d9f5` | Update widget.js for canonical Family Rhythms URL |
| 2026-12-20 | Current | `fbbee99c0d21fbb67d9dc18a04905e4f93c97846` | Update README.md for canonical Family Rhythms URL |
| 2026-12-20 | Current | `80f1037efef48eeaaff81f5692e6f0afc01a52dc` | Put playful connected family identity first while retaining existing pillars |
| 2026-12-17 | Current | `4ff2a96de68921873b3df285dccd585fb2940bf3` | Move Workouts section immediately above Chores |
| 2026-12-17 | Current | `97c8c0e2ae3f7fb32318bb9db168af4f3f113a9a` | Add Workouts checklist section and daily per-person workout notes |
| 2026-12-17 | Current | `5457e6444660b6c52f53b1d5729d02abd78bb292` | Open weekly meal plan by default and align completion chart weekdays |
| 2026-12-17 | Current | `ee6844bb9ba62fa348a8b8e08c7ef64aea4aa882` | Add family identity progress and retain time-of-day filtering |
| 2026-12-17 | Current | `175f9d76ba80a058c6b2e61da8ab1c421a70b50d` | Add rhythm progress filters and compact Today calendar and dinner |
| 2026-12-17 | Current | `eee54614d670a2616978fadfeb866f08392cb54e` | Simplify Rhythms and Meals with compact expandable views and quick groceries |
| 2026-12-17 | Current | `4c0c222e682024554c9192ff8cf72de381f9e5f3` | Simplify family routines, queue checklist saves, replace prompts, and add undo |
| 2026-12-16 | Current | `82de04f96194fe9d0106b5fa0d73632eaf81626a` | Replace Today person slicer with interactive stacked checklist progress |
| 2026-12-16 | Current | `4a411f3eae688d6846296662fc41fa7b9b3db5ce` | Show daily encouragement in morning push notification |
| 2026-12-16 | Current | `fac4c0129d4ed0fc6cc82bacabf8f377eb25c8d9` | Simplify Today checklist, remove completion prompts and add recurring tasks |
| 2026-12-16 | Current | `b96f871996bf8aebb22d39ee6bc490e6c53fa14c` | Handle daily checklist reminder notifications |
| 2026-12-14 | Current | `b1f0ea46814dd0de7da21192cec81bcbca0bf4fa` | Align detailed checklist progress with visible checklist tasks; exclude calendar events |
| 2026-12-14 | Current | `b91d02b269dcf5ab6a2b2d9a692f19ebaff53a41` | Remove translation suffix from daily Scripture attribution |
| 2026-12-14 | Current | `763983b7cee4bf215389501d8f8d8f51994e8650` | Fix Detailed checklist selection being reset on every render |
| 2026-12-14 | Current | `432ca4570549ca6aaf9c46694de362e3cc078da0` | Rotate 22 scenic backgrounds by date and time period; refine header typography |
| 2026-12-14 | Current | `309543068de94b8bc79a50a5a60a3e4f62be26f4` | Place date navigation below daily encouragement |
| 2026-12-14 | Current | `98f4909ce508618187d8f03afa4768f7765e829a` | Use Berean Standard Bible and attributed formation-focused daily quotes |
| 2026-12-14 | Current | `28d3fab5ff6d9907ad68c611a3d69cc9fe45ee18` | Add alternating daily Scripture and encouragement rotation and left align greeting |
| 2026-12-14 | Current | `019f1ff6abaf9a350f8c56137a59fca33a7537e2` | Simplify task completion choices to Family and Individual |
| 2026-12-14 | Current | `7b79f664b3f608bacb1ba335bea472ab2565eff7` | Right align greeting and use parents' first names |
| 2026-12-14 | Current | `7a2f75a6d604abb0a6157ab6ca22dfbb454199b5` | Match chat icon background and add time-aware profile greeting |
| 2026-12-14 | Current | `bea18d7cf9186171be4f47cb6f1acacfd79c85c6` | Show recurring daily checklist items under Our Rhythms |
| 2026-12-14 | Current | `b43dd91c5e9dc4fa75c15f4cfb28b5566b725f4d` | Keep event details in calendar and open day on second cell tap |
| 2026-12-14 | Current | `30a50253c7686accabb2a3db9052067f6cd9be66` | Use consistent labeled checkbox layout for person-specific checklist tasks |
| 2026-12-14 | Current | `321d50e7f3805fe8090665aaa9189fa3316c50e1` | Offer single occurrence or all instances when saving recurring tasks |
| 2026-12-14 | Current | `1d542dbdc9e65ab1534bcef77ffc186d750f69b2` | Match Today calendar card typography and spacing to dinner card |
| 2026-12-14 | Current | `3089c4cfa60c30f8b460fef46c73d6df7f4a53ca` | Compact calendar spacing and remove date selector backdrop blur |
| 2026-12-14 | Current | `038cc60c7c098484c3b5d49a66c286d6f666bbae` | Make header date selector more transparent |
| 2026-12-14 | Current | `3a24d0650310b99de1c4bbe46fd1d6b05365ec76` | Add calendar return action, default to simple Today and compact dinner card |
| 2026-12-14 | Current | `5fe83f7f83d415f7d1962c56e48fd33050f8c016` | Open calendar event details within selected daily checklist |
| 2026-12-14 | Current | `c1744c5f310c2f337786bf3a47e7cdbc23d8eb4a` | Select first day of future months and last day of past months |
| 2026-12-14 | Current | `e02bcd7410cf492b02c7641a6a6466259ae8edb7` | Confirm named participant when checking individual multi-person rhythms |
| 2026-12-14 | Current | `0aceee45b9ece138dcf8df42d974440f620e0e02` | Confirm participant attribution for multi-person assigned completions |
| 2026-12-14 | Current | `9a82210a6c145f6586ad0e27bbd0b4958934bb0e` | Use identical checklist rows and collapsible sections in both Today views |
| 2026-12-14 | Current | `7f1a490de0d7b51c0b210418bebc8bd4e21155a8` | Use accurate full-day checklist summary heading |
| 2026-12-14 | Current | `f5b4b8cebb4d9994c6a63dbb106cbe79a96f0c2e` | Default Today to detailed and simplify view selector |
| 2026-12-14 | Current | `66d11b5ec89944ca95044586d4e3ff2ee378407b` | Add collapsible simple checklist sections with completion counts |
| 2026-12-14 | Current | `a8bbb657d251b440462b9dd308b40e19c31f2151` | Unify detailed and simple Today checklist layout while retaining assignments |
| 2026-12-14 | Current | `7945c878d2399fb81248b278fec092bb4f2da2bf` | Add Togetherness identity icon |
| 2026-12-14 | Current | `7aed46259b623b4a335c5db5384ee890224d376e` | Move export controls to bottom of page content |
| 2026-12-14 | Current | `86c111f67e5d272796416f6e6425f29c0dedd7ef` | Add checklist and rhythm sharing and calendar ICS export |
| 2026-12-14 | Current | `b1a2ace5ef160e85b8786737fbefee73b49cda28` | Support shared, assigned and per-person rhythm completions |
| 2026-12-14 | Current | `51819ab54bc8a914c806a862c70fbd097b1ea468` | Enable private meal journal with photo uploads and person filtering |
| 2026-12-14 | Current | `5766cc4ca1f0c47c96e053a55881b264d76e35c6` | Use week ranges and seven-day navigation for weekly views |
| 2026-12-14 | Current | `22ccf4d7239bd089ae550910a61954f29dac90d1` | Move calendar above dinner in simple Today view |
| 2026-12-14 | Current | `6bca60fe4e70acc789ffe800994cfaf6b4273335` | Restore full-width daily progress and keep family identity dashboard in Rhythms only |
| 2026-12-14 | Current | `55efceffe2a296bd97020d59ecfdd9fb8ced9ca3` | Hide empty calendar checklist section on Today |
| 2026-12-14 | Current | `fe84295693ed2917e4384495efce4eececb49e65` | Keep compact identity labels on one line and align progress tracks |
| 2026-12-14 | Current | `3164e0edbb1470b6d8c20b0a199157d8a03cd0de` | Compact detailed Today summary into two columns and reorder calendar dinner checklist |
| 2026-12-14 | Current | `98782d98cea62277083a97aaf66fabb6128b59aa` | Add checklist counts and default view, move dinner, support multiple identity links and icons |
| 2026-12-14 | Current | `f5fd9b1d7c7cc0f5e84ef1f7ec60e813006d0655` | Add personal simple checklist mode and streamlined calendar quick-add popup |
| 2026-12-14 | Current | `33ba17bbfff6cf896de0df17683a094940f66444` | Keep scenic header height consistent across chat, settings and dated pages |
| 2026-12-14 | Current | `7c834cb669ff63749d04d6410088c482bdc1d3e8` | Add compact month date picker to header date selector |
| 2026-12-14 | Current | `f1838712f6462a64a364ddd13cfec5aef422f2dc` | Fix calendar overlapping fixed navigation by moving nav outside scenic stacking context |
| 2026-12-14 | Current | `17a46861382fd38c0e97cc554afd38b7fd248195` | Polish centered date selector with translucent pill and outline chevrons |
| 2026-12-14 | Current | `01b199212b426c4d319c49e313d499b74fe016a1` | Restore former header title and center compact date controls |
| 2026-12-14 | Current | `63ae2b30f35b61c611c944f42455b247a2afb37e` | Refine scenic header typography and reveal more background photography |
| 2026-12-14 | Current | `3012cab71217f04917f9c2a50406abbd36d4fadc` | Make title return home, add chat close with scroll restoration, move settings into account menu |
| 2026-12-14 | Current | `a08a3069f38e931f1d587215782edbf22e6690a4` | Consolidate four-tab navigation and move meals and groceries into dedicated page |
| 2026-12-14 | Current | `97fb0e9a0099a48b059142d31015303b35e0e236` | Simplify identity contribution legend to Mama, Daddy and Family |
| 2026-12-14 | Current | `2204474c764f47554e22e3aa5a38c355b6b6b858` | Unify family identity pillars and practice metrics into one list |
| 2026-12-14 | Current | `459a792151d4becc28cc1fc10bed507498f6291d` | Add identity selectors to task, calendar and grocery editors and count linked calendar activities |
| 2026-12-14 | Current | `06db2ee261fddef974f0d934b98166862dcaefde` | Allow household-specific site title in Settings |
| 2026-12-14 | Current | `803b1951f9049b6ad55349dd9cd8d290a4eb57bd` | Use modal grocery entry with consistent plus control |
| 2026-12-14 | Current | `8658619739081f552a9b16d16bcadbfdb8538d3f` | Add recurring rhythm entry, modal editors, outside dismissal and identity contribution bars |
| 2026-12-14 | Current | `d3a4a4e0b8fae414625759dba66917bad49db167` | Default calendar selection to today and preserve day when browsing months |
| 2026-12-14 | Current | `d3347d6b03955d2362095ee5aa5c418002170aee` | Constrain calendar range bands to single-line height |
| 2026-12-14 | Current | `1e478be4848ab40b839d0c290f33f7b7cd1dd17c` | Restore wrapped daily calendar tiles and reserve bands only for date ranges |
| 2026-12-14 | Current | `d69213ce71b9e5a75cfa0938279383c3055a543b` | Render multi-day calendar events as continuous weekly bands |
| 2026-12-13 | Current | `835176cbf9ebb036a3437d3fbef14f5db5a69883` | Reverse calendar swipe directions |
| 2026-12-13 | Current | `54daee838abe3ea509d9dfc07b50fbc7b4c29b3b` | Add horizontal swipe navigation to monthly calendar |
| 2026-12-13 | Current | `4b535f72799f8598672a90c3d19537cc359ae226` | Group calendar events at top of daily checklist |
| 2026-12-13 | Current | `8decdbcaa073fae40bc06f80fb874a299f56d275` | Keep daily reflection accessible only under Rhythms |
| 2026-12-13 | Current | `52cf6413745282413a0cc2be643267a5ae3afa52` | Add private daily reflection survey and 9 PM Central prompt |
| 2026-12-13 | Current | `ac803f08b0d46a12bc7d69462297d6204762b19c` | Align Today family identity heading and period controls |
| 2026-12-13 | Current | `a2df66a31f0de77abcf2392964f6b210db9912d7` | Fix recurring calendar date arithmetic and session-based chat privacy |
| 2026-12-13 | Current | `8fd129f49b39b7a31be2cb6d630dfc4bb25648e1` | Restore full-width compact member selector and make identity heading navigable |
| 2026-12-13 | Current | `56c2185a1d1a8ddc6e2a6398a87d3e49fead36b0` | Add aligned identity progress tiles with day and week views |
| 2026-12-13 | Current | `e7b5bea62417eaab18690841a3fbdea2a1441839` | Compact family member filter while retaining accessible selection controls |
| 2026-12-13 | Current | `481ba59d279b4b549596c3014cf04f967f86a661` | Add identity practice metrics, weekly participation and family reflection |
| 2026-12-13 | Current | `84125ff77b265129d0ca41afedad11d39cfeabdb` | Use selected running figure for Movement identity |
| 2026-12-13 | Current | `4d1f673a61c6732ae6417515cbc2c21ef40e6214` | Refine movement icon into recognizable running figure |
| 2026-12-13 | Current | `da2ecb095d3a1cbf6f798f10726978ab1e166be2` | Support recurring calendar series and per-occurrence overrides |
| 2026-12-13 | Current | `9376eef51bbc33bbbf7582ea14f73b01495a6e90` | Introduce family identity pillars and connect recurring rhythms |
| 2026-12-13 | Current | `0c62fb7fe644f75d6507a90c6671474686bc60a6` | Link combined development history from README |
| 2026-12-13 | Current | `49a83e353685058bcd533c3e0e969fe42836c153` | Preserve original and current development commit records |
| 2026-12-13 | Current | `8c8a79b9504ae5ec2dd4dcb67d45e3d2109f7609` | Add product and architecture documentation |
| 2026-12-13 | Original | `3b344d8709f92fcac9c372201640e126f353e014` | Retire original app and redirect to current Family Rhythms |
| 2026-12-13 | Current | `d50eebc7699ce1fbf4e9d340a415b5ff594465bb` | Remove preview and version branding |
| 2026-12-13 | Current | `63bd0def1386365f174cd9e5755fd6c34e8a1054` | Remove preview and version branding |
| 2026-12-13 | Current | `3f9ba0e04b32534a2fd0e45caaa39adc1c04fc77` | Replace member chips with multi-select dropdown and distinct Family filter |
| 2026-12-13 | Original | `fcde256dece4bbbb13650d63bf3c102345a636c0` | Replace member chips with multi-select dropdown and distinct Family filter |
| 2026-12-13 | Current | `065e954bbff4ae176d3222e31c750889d1ffddbf` | Add persistent multi-member filters and shared task and event assignments |
| 2026-12-13 | Original | `92c7022a1784b49b900986be562d1bff1cf7c719` | Add persistent multi-member filters and shared task and event assignments |
| 2026-12-12 | Current | `7abb09f3540e83ab6fd17e82934f4646e316f39b` | Open chat at newest message and preserve manual history scrolling |
| 2026-12-12 | Original | `3a522590417fb3e44139160fcec816e6d9d06557` | Open chat at newest message and preserve manual history scrolling |
| 2026-12-12 | Current | `894f6ca68eac1b740b518a910a44c6b45290e4e7` | Use square 44px date navigation buttons |
| 2026-12-12 | Original | `447ccbbc9250624fc9040aa3f8304c31ba2813b3` | Use square 44px date navigation buttons |
| 2026-12-12 | Current | `8029a2d63212dcb58912d32408248efe04cc1de5` | Compact iPhone-inspired chat composer and message bubbles |
| 2026-12-12 | Original | `49dfcc82b752c42f27c0cd0de0391d059886c973` | Compact iPhone-inspired chat composer and message bubbles |
| 2026-12-12 | Current | `b1723b33df9cf8fbac85c015e94a30003459662b` | Keep completed tasks and appointments in their original checklist positions |
| 2026-12-12 | Current | `b20ecd454d4f62ede45843320fa762825c28f57e` | Make horizontal week a compact date slicer for selected-day agenda |
| 2026-12-12 | Original | `7b6fea84a9c78480ff1886e08e10a35809f51174` | Make horizontal week a compact date slicer for selected-day agenda |
| 2026-12-12 | Current | `f3879e4dc42e524821fd618d529c8db2333cfc45` | Balance widget columns and use more of right edge |
| 2026-12-12 | Original | `08d95b3482dc12561761dfff76afbff55ba1d395` | Balance widget columns and use more of right edge |
| 2026-12-12 | Current | `6d0a258c323af543ea59c0b94f783ea54b670c04` | Give dinner full widget width below progress and appointments |
| 2026-12-12 | Original | `391db0d6689dc6f7a24d67b35995bf1fbb0783ce` | Give dinner full widget width below progress and appointments |
| 2026-12-12 | Current | `6f5c2909af36cbf4a05bc959dab054237884d57e` | Reserve vertical space for two-line dinner label and scale long meals |
| 2026-12-12 | Original | `0022dd330a0060955b6e6970da9108be0ca26251` | Reserve vertical space for two-line dinner label and scale long meals |
| 2026-12-12 | Current | `40acf29d30108f516b95b5786ce6a26e86007f7a` | Support private photo attachments in family chat |
| 2026-12-12 | Original | `7ad2ea7aee1ac162cb242e9592d94e5b136f7dee` | Support private photo attachments in family chat |
| 2026-12-12 | Current | `7dc777cce8ac99087ff16ce8ef9fb02aa0df0507` | Add individual chat deletion and owner-only clear history |
| 2026-12-12 | Original | `7c0efc1339b5651327499cd702b91c64b6753cdf` | Add individual chat deletion and owner-only clear history |
| 2026-12-12 | Current | `dca203bbf9c39a8114eba69d573a2422dedf45f0` | Increase widget typography and extend appointment column toward right edge |
| 2026-12-12 | Original | `35d72a4bab8d7468fa2e20382206be071a7a9361` | Increase widget typography and extend appointment column toward right edge |
| 2026-12-12 | Current | `f68ce7b42b7651474f3a08ef006f01b80e8fd7cf` | Improve widget column spacing and wrap appointment titles |
| 2026-12-12 | Original | `46690af636ebbf95c4c8c4d56beed8540128a1ed` | Improve widget column spacing and wrap appointment titles |
| 2026-12-12 | Current | `a2d1e684c0b3bda640b18d954581afc66cc0011d` | Wrap calendar event titles within day cells |
| 2026-12-12 | Original | `7fcbee1006fa35f0f683ebf2910f239f2b2fad5d` | Wrap calendar event titles within day cells |
| 2026-12-12 | Current | `f1cd7436d2b35796e7e79a4f09d2b3b9aac56c0b` | Use compact TimeTree-inspired calendar grid and horizontal week navigation |
| 2026-12-12 | Original | `5016f664416160fa143d527adf23d98b58b9723d` | Use compact TimeTree-inspired calendar grid and horizontal week navigation |
| 2026-12-12 | Current | `14d9fb6a374c594e50cc13013554271a59395ff0` | Add slide-to-reveal privacy cover for family chat |
| 2026-12-12 | Original | `54486abd9694ca500c3da05f9638ab66c9d7f46a` | Add slide-to-reveal privacy cover for family chat |
| 2026-12-12 | Current | `7fdf608c6b12258e67eb6c17868cc3d1c307e94b` | Remove appointment add button from Today header |
| 2026-12-12 | Original | `b0c331d0fe7fcd542d2aad46f1d4d788910435c0` | Remove appointment add button from Today header |
| 2026-12-12 | Current | `8357ba5bc4fda5ebe603a05112ce8a9caca5d97d` | Add TimeTree-style month event labels, categories and multi-day dates |
| 2026-12-12 | Original | `e89a6868e0bf819048b8001c3818c36ab2d470de` | Add TimeTree-style month event labels, categories and multi-day dates |
| 2026-12-12 | Current | `c95e3ddf9c33a15d63dd8272caba9968bffb760a` | Place appointments in daily rhythm sections by start time |
| 2026-12-12 | Original | `213e36322181a2600f96fa4b649225319b110160` | Place appointments in daily rhythm sections by start time |
| 2026-12-12 | Current | `cb29c52e8539debff35d6239d5f8fa632b7e35ec` | Display daily appointments and completion totals in home screen widget |
| 2026-12-12 | Original | `767b93e08b5690c99e886d2203e5d91e04ab4ac2` | Display daily appointments and completion totals in home screen widget |
| 2026-12-12 | Current | `db692e5bc4c43e82aa8b4810ba400bdfa7834354` | Retain selected-day list alongside week and month calendar views |
| 2026-12-12 | Original | `c27bb8488833a523d426e65fc11f11c0822709c1` | Retain selected-day list alongside week and month calendar views |
| 2026-12-12 | Current | `baa05cebff05cde0ac227f53910ba51ab946dee5` | Handle morning agenda notifications separately from chat |
| 2026-12-12 | Original | `4582e9e6ec0c715a3fd3916c969a666e4e8da2d8` | Handle morning agenda notifications separately from chat |
| 2026-12-12 | Current | `70e749ece763759cd98a60f49e4fcd7edff9e1d9` | Add chronological family agenda and checkable daily appointments |
| 2026-12-12 | Original | `402324e1b7faf7c4ac09106a89aff47dfe838440` | Add chronological family agenda and checkable daily appointments |
| 2026-12-12 | Current | `82dfc967ceeddc814f74c0f069492f890de56e56` | Separate daily checklist changes from master settings and open selected calendar date |
| 2026-12-12 | Original | `5344fa967129b402ca9446c2ff9c7b1fac1f3ff4` | Separate daily checklist changes from master settings and open selected calendar date |
| 2026-12-12 | Current | `75be2e5a0a05c28eb4718791ec7a8eff0f0abc70` | Add date-specific checklist edits and direct remove controls |
| 2026-12-12 | Original | `dd50aabcaeade0c3a857640d3796a4f74949debe` | Add date-specific checklist edits and direct remove controls |
| 2026-12-12 | Current | `1ed2bb7335a01277788f45821316cf4df46b618e` | Integrate opt-in chat push notifications |
| 2026-12-12 | Current | `07d64415a6c955304205ed2b04fae990ea4e5316` | Add family chat push service worker |
| 2026-12-12 | Original | `c7eddf89d9d415282376e2043158a6158d20e429` | Integrate opt-in chat push notifications |
| 2026-12-12 | Original | `e423b39fae53bcf89c2f01a09faad642fa96a1f7` | Add family chat push service worker |
| 2026-12-11 | Current | `9f5b71f5ce191884b11dfa36645f03ce83fae8a6` | Wait for initial auth session before revealing app and avoid duplicate sign-in renders |
| 2026-12-11 | Original | `761a79ce76ff294623e463bc003efb52af17b6ee` | Wait for initial auth session before revealing app and avoid duplicate sign-in renders |
| 2026-12-11 | Current | `6eee0ea6b403229701f44f0eda1500b9ae639dbd` | Install V2 iPhone home screen icon and app name |
| 2026-12-11 | Current | `dad5d79a17985f8775de296e4fe2c0a02ede074b` | Use sage green V2 home icon |
| 2026-12-11 | Current | `abed701bc42762d0b64a43e6fc0b5c9ca697c4b0` | Add V2 scenic Scriptable widget with shared household data and Central Time photo rotation |
| 2026-12-11 | Current | `69ffec5603349ce49b83159ef3236fd2b231189a` | Remove title panel and improve scenic title contrast |
| 2026-12-11 | Current | `422fa9a8e6573ffee99aa9ef6df29b11d0320654` | Rotate five curated daytime landscapes by Central calendar date |
| 2026-12-11 | Current | `19722cb5eff5a3f2af4e2bd40168302d9d4ccf14` | Move ambient landscape behind translucent title navigation and date controls |
| 2026-12-11 | Current | `2ce48c041e041a75f113b36691e6bb2e5de9763d` | Improve hero text contrast with inset cream panel and clear landscape space |
| 2026-12-11 | Current | `3a63ce77fd28b2aa0d39346b72ca4894bf80057b` | Make ambient landscape the full daily focus hero background |
| 2026-12-11 | Current | `eaebe8a2aba5b01a992a238dea35de73a81f9650` | Use country path photograph for daytime ambient landscape |
| 2026-12-11 | Current | `6cdcc6f4fa5c859fb490b3fab100193be9d3fa24` | Use curated Unsplash landscapes with built-in illustration fallback |
| 2026-12-11 | Current | `dba7dc24ff8cfe2aac41b672785c52b6e7f08e3a` | Allow editing tasks directly beside checklist rows |
| 2026-12-11 | Original | `14eb1b90632eaa7229df23d687cc9a45f44a1a3c` | Allow editing tasks directly beside checklist rows |
| 2026-12-11 | Original | `4f7d549b55c61f00ac853b393320cdaf95d9aaa0` | Allow inline checklist editing and adding tasks from routine sections |
| 2026-12-11 | Current | `502d69fe8e010b2d4d781e669343d9c2fe4692f2` | Replace external photos with quiet minimal time-aware landscape artwork |
| 2026-12-11 | Current | `bb18992e0a68c73ec649d787f83116114122a001` | Add quiet time-aware nature photography using Central Time |
| 2026-12-11 | Current | `c156941238c0d6a98c67a86a9fb6666593c3e532` | Copy compatible V2 asset: supabase/family-chat.sql |
| 2026-12-11 | Current | `834145af86cdddfc649796fff093479f09829b38` | Copy compatible V2 asset: icon.svg |
| 2026-12-11 | Current | `32595ae9e6ca2508372f68b1d6b2c11917300c59` | Copy compatible V2 asset: manifest.json |
| 2026-12-11 | Current | `2fb9d668fcd418cbbaa2a14590c331f2191cf40a` | Build independent V2 calm mobile experience with focus, priorities and completion disclosure |
| 2026-12-11 | Original | `ee7478b1178baf78b9c009858ba91dc7fdefb655` | Add family chat tab with authenticated messaging and realtime refresh |
| 2026-12-11 | Original | `d5f17e788155da4ff27835acd661a1668c3464a6` | Add household-isolated chat migration |
| 2026-12-11 | Original | `ce74e9123b9aed415c8bf302d315382e83acd2f4` | Add authenticated Scriptable family widget with assignment filtering |
| 2026-12-11 | Original | `336347b6aaae0655f944180d6d818df1f7d8fb3b` | Shorten visible title and reduce header height on mobile |
| 2026-12-11 | Original | `b53bafe4895e0980099985cedcc5c6669e83a101` | Fix NaN checklist rendering, expand Rhythms overview, add calendar count and percentage switch |
| 2026-12-11 | Original | `7650081766e1f5bf3995c763ad20ba1c681f8e4d` | Add outline navigation icons and improve mobile typography and touch targets |
| 2026-12-11 | Original | `64d694892256f81a28d3f055576ed61afa13c48f` | Simplify navigation to Today, Calendar and Rhythms; move routine editing to Settings |
| 2026-12-11 | Original | `11e06173d41e71aae0d1a446e2c3fdeab1dadb84` | Use accomplishment counts instead of percentage grades across tracker |
| 2026-12-11 | Original | `188bfb7933dab2899a931835f309eaa0a8dc18d4` | Add weekly and monthly family calendar with shared event editing |
| 2026-12-11 | Original | `7151bd0bdea0e02ae1ff239787c56ae31fb0a2bc` | Add household dashboard with weekly metrics, trends, assignment and routine breakdowns |
| 2026-12-11 | Original | `99ea36e74ba7845b5874544a1a616dc192fa7494` | Move primary navigation to top and Settings to bottom |
| 2026-12-11 | Original | `e94833e946c7048676f6aaa1a0b84cf0a55b4acd` | Add native iPhone PNG touch icon |
| 2026-12-11 | Original | `1ee266e135fc247be847359a397dfdc3dfd890f4` | Link official family icon and home screen title |
| 2026-12-11 | Original | `872357967b6f23427187719cac4e411bf8ee77e8` | Set home screen name to Family Rhythms |
| 2026-12-11 | Original | `c16179044a3d7bca157cfe3e2310ab40c652fbbc` | Use family home as official app icon |
| 2026-12-11 | Original | `3ca4d0d93a6cc598cac8de854bd95d182ddb019d` | Add downloadable family logo |
| 2026-12-11 | Original | `dfc19dda255f5b5d8bafd366a42d5f84e1b6f857` | Add downloadable family logo |
| 2026-12-11 | Original | `c71bd7c7065ddbbb5ed0f273bacd51b31191369f` | Add editable recurring tasks, household assignment labels, filters and date-specific dinner overrides |
| 2026-12-11 | Original | `e31fe85f431a93eca08aec8381ce825c48467ae0` | Hide account details behind expandable profile icon |
| 2026-12-11 | Original | `74ae6190f0a28464abbb2712088e528f55b0c5b8` | Restore original typography and reference iOS home screen icon |
| 2026-12-11 | Original | `8a70c6063e4a56eb4ad540ef868e4a3a1cf71a0d` | Add simple tracker icon |
| 2026-12-11 | Original | `ce8b3a95999113c248ed96a88ee47e6f4d109fef` | Add home screen app manifest |
| 2026-12-11 | Original | `e16de14a81fa5f3e9607839d31959aa776c9f2da` | Connect household tracker to Supabase authentication and shared data |
| 2026-12-11 | Original | `a63a7c91b537fbc33bedc556cae61610afe1c8a5` | Use clean native system typography |
| 2026-12-11 | Original | `5c149af6a2bb2c5ed4a58053a736b31a111e2569` | Simplify app title and remove branding taglines |
| 2026-12-11 | Original | `7dff25156ad1bac79312d217276434079eefcdf2` | Add mobile Family Rhythm demo |
| 2026-12-11 | Original | `a15ac00c394055da2d398572fb14066b0e03edcf` | Initialize Family Rhythm project |
