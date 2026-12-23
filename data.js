const projects=[null,...`2025 Showreel|q_0jPRTAhDU|WDCEV3G|reel
Reverie|tKdAd3eByy8|WDCEV3G|copy-of-bladee-false
Never Knows Best|vQfzNebDBzg|WDCEVG|nvrknowsbest
Grey Day 2026 Tour|iDfK930yJ4YL iDeFg5NMySsK rDeXidbkpO9v iDdzV3fYhpfR iDdhOXMFqV0N iDdKB14xKYHh|Shot with Dill35mm · Editing · VFX · Color|copy-of-reverie-short-film-1
Percaso — Closemyeyes|zyM1_Pa08fI|DCEV3G|percaso-closemyeyes
Bladee — False|rN7nn3M1Zi8|VFX supervisor · Lead 3D & VFX artist · Compositing|bladee-false
Hometown Heroes — $B Documentary|_MCV5puCv5w|CEG|sb-documentary
Myspacemark — Vossen|uLy_X5Iix5c|DCEVG|copy-of-within-reach-short
Zuro — Ricky Blouse|8ruGQochOdg|CEG|zuro-rickyblouse
Ronshach — Finesse|V6Y_wXQxRvw|DCEG|copy-of-copy-of-within-reach-short
Somewhere Between Stops|20YWqf7xFW8|DCEV3|copy-of-reverie-short-film
Percaso — Spring Breakers|wXWDMdjBlIg|DCEVG|percaso-spring-breakers
Within Reach|JRe6SI1xfZU|DCEG|copy-of-percaso-get-off
Percaso — Get Off|IFKTTPpgISk|DCEV3G|percaso-getoff
Myspacemark — Persian|AHgLTICVpLQ|DCEG|myspacemark-persian
Cigarettes and Silhouettes|1jgeQWTf6e4|DCEV3G|cigarettesandsil
Maxon — Hate Me 2|-VQ2Kw4WtIQ|Co-directed with Maxonmargiela · Cinematography · Editing · Color · 3D|maxon-hate-me-2
Percaso — Poles|O6JRamWuqww|DCEV3G|percaso-poles
Kim Petras — I Like Ur Look|E4JPoTK1mqs|VFX · Mac OS animation · Screen replacement · Compositing · 3D|kimpetras-ilul
Percaso — Enough (ft. Polo Youngin)|_mMr7QibuVE|DCEG|percaso-enough
Crystal Clear|6doBvx8lKEU|DCEVG|crystalclear
Jack London — Ghost|UfTCYhYm6yY|DCEVG|jacklondon-ghost
Ronshach — And|10-wAJKiAf6vR5PCynEILf90Bp5Ntx9JO|DCEVG|ronshach-and
OsamaSon — Ref|K5R59EIEXLA|V|osamason-ref
Alone in Space|aPKsAcrJ7nao|3D animation · Simulation · Compositing · Texturing · Sculpting · Sound design · Color|aloneinspace-short
Ronshach — Sing All About Me|1CRG7eKHu4Sjnc2qWkRfq5BhcpQHG-Fpy|DCEV3G|ronshach-singallaboutme
KWN — Back of the Club|9kHvd_iaQ9Y|3D animation · Compositing · Shot stitching|kwn-backoftheclub
See You at the Next Stop|HxppT_-17l0|DCEVG|seeyouatthenextstop
Nofaithstudios × H-Lorenzo SS24|ww9hb5z2nWk|CGI · Animation · Simulation · Texturing · Shading · Lighting|nofaithstudioshlorenzo
Brennan Jones — Fashiontrappin|Ry24JKVdRjI|Co-directed with JTVIISUALS|copy-of-king-von-polo-g-phil-jackson-visualizer
Maxon — Muddy|0zSZjsEs13E|EVG|maxon-muddy
Lil Tecca & Don Toliver — I Can't Let Go|uL4uuF0778U|3D · VFX · Compositing|icantletgoteccadon
King Von & Polo G — Phil Jackson|mKb2GhpJt3E|3D visualizer · Animation · Compositing|king-von-polo-g-phil-jackson-visualizer
Dom Corleo — What Dey Say|IvBHlyKdpyk|3D · VFX · Compositing|copy-of-brennan-jones-fashiontrappin
Nettspend — Summer Smash Stage Visuals|aJtUGC9o8DYL a5-WDpmSksxZ a6GUTpbkwkFo a4-9Qdqi7pRg|3D sets · Camera animation · Lighting|nettspend-summer-smash
BLP Kosher — Wicked Miracle|c-xpXUJSOkY|3D animation · Compositing|blp-kosher-wicked-miracle
FTP — Charlie (feat. Chief Keef, Frais)|zlDCwM5C4lM|3D camera animation|ftp-charlie-feat-chief-keef-frais
Lil Mabu — Oppy Day (Live Mic)|f0hGXjX1qx0|3D slime animation · Compositing|mabu-oppyday
Charlieonnafriday — When I'm Leaving|QIBzlL-vgx4 aNTCZVIXV9_G|3D CGI compositing|charlieonnafriday-whenimleaving
Gxbep — Get Up|xAF2wicZEW0 0ZoFbchuL_8|3D set · Green screen compositing · Animation|gxbep-get-up-custom-3d-set
3D Set Extension Practice|91kDHZkFDmU|Unreal Engine animation · Nuke compositing|3d-set-extension-practice
Tana — Hell Nah|SYTitNqut68|Lightning compositing|tana-hell-nah-composites
Tana — Gon B OK|hUELxeik7aM|Day-to-night compositing · 3D · Particles · Rotoscoping|tana-gon-b-ok-composites`.split('\n').map((line,j)=>{
let [title,clips,credit,path]=line.split('|'),id=j+1
if(/^[WDCEV3G]+$/.test(credit))credit=[...credit].map(k=>({W:'Writing',D:'Direction',C:'Cinematography',E:'Editing',V:'VFX',3:'3D',G:'Color'})[k]).join(' · ')
let type=id===1?'Showreel':[2,3,11,13,16,21,28].includes(id)?'Short film':id===7?'Documentary':[4,35,38].includes(id)?'Live':id===29?'Commercial':[25,41,33].includes(id)?'Visuals':'Music video'
return {id,title,clips:clips.split(' '),credit,path,type}
})]

const catalog={"added":[],"order":[1,3,4,2,11,7,5,6,12,8,9,10,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43]};
