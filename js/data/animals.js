export const animalCatalog = [
  ["kucing","🐱","mammal"],["kelinci","🐰","rabbit"],["ikan badut","🐠","fish"],["burung hantu","🦉","bird"],["kura-kura","🐢","reptile"],
  ["anjing","🐶","mammal"],["singa","🦁","mammal"],["gajah","🐘","elephant"],["jerapah","🦒","mammal"],["zebra","🦓","mammal"],
  ["monyet","🐒","mammal"],["panda","🐼","mammal"],["beruang","🐻","mammal"],["rubah","🦊","mammal"],["serigala","🐺","mammal"],
  ["kuda","🐴","horse"],["sapi","🐮","horse"],["kambing","🐐","horse"],["domba","🐑","horse"],["babi","🐷","mammal"],
  ["rusa","🦌","horse"],["unta","🐫","horse"],["kanguru","🦘","horse"],["koala","🐨","mammal"],["landak","🦔","mammal"],
  ["kelelawar","🦇","bird"],["tupai","🐿️","mammal"],["berang-berang","🦦","mammal"],["kuda nil","🦛","mammal"],["badak","🦏","horse"],
  ["buaya","🐊","reptile"],["ular","🐍","snake"],["cicak","🦎","reptile"],["komodo","🦎","reptile"],["katak","🐸","amphibian"],
  ["dinosaurus","🦕","reptile"],["lumba-lumba","🐬","whale"],["paus","🐳","whale"],["hiu","🦈","fish"],["gurita","🐙","octopus"],
  ["kepiting","🦀","crab"],["udang","🦐","fish"],["ubur-ubur","🪼","jellyfish"],["penguin","🐧","bird"],["flamingo","🦩","bird"],
  ["merak","🦚","bird"],["bebek","🦆","bird"],["ayam","🐔","bird"],["kupu-kupu","🦋","insect"],["lebah","🐝","insect"],
].map(([name, emoji, kind]) => ({ name, emoji, kind }));

const drawings = {
  mammal: '<ellipse class="animal-fill" cx="105" cy="112" rx="58" ry="35"/><circle class="animal-fill" cx="158" cy="82" r="25"/><path d="m143 62-7-23 22 14m10 9 9-22 9 29M63 132l-4 30m28-22-2 22m44-24 3 24m22-31 8 29m-4-58q25 5 32 23"/>',
  rabbit: '<ellipse class="animal-fill" cx="105" cy="120" rx="58" ry="34"/><circle class="animal-fill" cx="158" cy="91" r="25"/><path class="animal-fill" d="M146 72c-18-32-8-65 5-62s14 39 13 59m10 2c4-34 22-53 31-44 10 10-8 40-29 54Z"/><path d="m76 146-5 18m31-14-2 16m42-28 8 26"/>',
  fish: '<path class="animal-fill" d="M36 100c25-44 82-55 130-22l32-31v106l-32-31c-48 33-105 22-130-22Z"/><path class="animal-fill" d="m100 70 23-34 24 46m-47 42 23 34 24-46Z"/><path d="M55 113q18 12 35 0m40-29q10 16 0 32"/>',
  bird: '<ellipse class="animal-fill" cx="105" cy="108" rx="57" ry="43"/><circle class="animal-fill" cx="154" cy="72" r="25"/><path class="animal-fill" d="m177 69 34 12-34 12ZM93 91q38-35 66 3-30 42-66 10Z"/><path d="m84 147-4 20m28-20 1 20m-14 0h14m-30 0h12"/>',
  reptile: '<ellipse class="animal-fill" cx="105" cy="110" rx="58" ry="38"/><path class="animal-fill" d="M54 106q8-58 55-58t56 58Z"/><circle class="animal-fill" cx="177" cy="108" r="20"/><path d="m65 136-15 20m44-8-8 19m53-31 17 20m-5-40q14 7 23 3"/>',
  elephant: '<ellipse class="animal-fill" cx="101" cy="111" rx="62" ry="43"/><circle class="animal-fill" cx="155" cy="81" r="32"/><ellipse class="animal-fill" cx="128" cy="83" rx="20" ry="29"/><path class="animal-fill" d="M177 92c23 4 25 28 9 43-7 7-8 16-7 25-17-6-21-18-16-31l2-23Z"/><path d="m68 143-2 24m32-17v17m39-26 5 26"/>',
  horse: '<path class="animal-fill" d="M48 102q15-35 72-29l28 17 32-25 23 13-18 29q1 44-35 47H76q-29-9-28-52Z"/><path d="m63 139-3 29m29-22-1 22m48-24 4 24m25-31 7 31m-29-86q17-30 38-12m-75-2-13-21 29 13"/>',
  snake: '<path class="animal-fill" d="M31 142c0-34 55-18 55-48S45 78 54 50s67-29 83-3-16 42-32 28-24-6-21 4 49 1 64 29-7 45-43 35"/><path d="m178 61 16 4-14 7"/>',
  amphibian: '<ellipse class="animal-fill" cx="108" cy="118" rx="56" ry="38"/><circle class="animal-fill" cx="75" cy="79" r="19"/><circle class="animal-fill" cx="143" cy="79" r="19"/><path d="m71 139-23 19 21-1m70-18 23 19-21-1m-44-5-20 20m52-20 20 20"/>',
  whale: '<path class="animal-fill" d="M35 107c14-43 60-59 112-43l36-31 1 48 29 20-29 20-1 47-36-31c-52 16-98 0-112-30Z"/><path d="M79 116q18 14 37 0m-13-51q-2-18 12-23m-10 23q14-19 25-17"/>',
  octopus: '<circle class="animal-fill" cx="110" cy="82" r="43"/><path class="animal-fill" d="M77 111q-28 18-25 46t-18 18m51-58q-14 27-5 47t-11 23m37-29q-3 29 15 43t4 20m10-61q17 24 9 45t12 18m-1-77q28 12 29 37t19 19"/>',
  crab: '<ellipse class="animal-fill" cx="110" cy="111" rx="49" ry="32"/><path class="animal-fill" d="M67 94Q38 71 29 90t24 23q-18 21-2 31t34-19m91-31q29-23 38-4t-24 23q18 21 2 31t-34-19Z"/><path d="m79 134-22 25m42-17-10 24m52-32 22 25m-42-17 10 24m-18-78V50m0 14-15-15m15 15 15-15"/>',
  jellyfish: '<path class="animal-fill" d="M48 100a62 62 0 0 1 124 0q-15 17-31 0-15 17-31 0-15 17-31 0-15 17-31 0Z"/><path d="m72 104-7 55m31-55 2 68m30-68-2 68m31-68 7 55"/>',
  insect: '<ellipse class="animal-fill" cx="108" cy="110" rx="18" ry="46"/><ellipse class="animal-fill" cx="108" cy="67" rx="21" ry="19"/><ellipse class="animal-fill" cx="78" cy="93" rx="27" ry="17"/><ellipse class="animal-fill" cx="138" cy="93" rx="27" ry="17"/><path d="m97 52-15-25m38 25 15-25m-28 56-31-14m31 30-36 2m36 13-31 19m31-50 31-14m-31 30 36 2m-36 13 31 19"/>',
};

const faces = {
  mammal: '<ellipse cx="153" cy="76" rx="8" ry="12" fill="#fff"/><ellipse cx="155" cy="77" rx="4" ry="7" fill="#29334a"/><ellipse cx="174" cy="81" rx="7" ry="10" fill="#fff"/><ellipse cx="175" cy="82" rx="3" ry="6" fill="#29334a"/><ellipse cx="177" cy="97" rx="11" ry="8"/><path d="m172 95 5-3 5 3m-5 5v5m0 0q-5 5-9 0m9 0q5 5 9 0"/>',
  rabbit: '<ellipse cx="153" cy="87" rx="8" ry="12" fill="#fff"/><ellipse cx="155" cy="88" rx="4" ry="7" fill="#29334a"/><ellipse cx="173" cy="91" rx="7" ry="10" fill="#fff"/><ellipse cx="174" cy="92" rx="3" ry="6" fill="#29334a"/><ellipse cx="177" cy="105" rx="10" ry="7"/><path d="m173 103 4-3 4 3m-4 5v5m0 0q-5 4-9 0m9 0q5 4 9 0"/>',
  fish: '<ellipse cx="73" cy="91" rx="8" ry="11" fill="#fff"/><ellipse cx="75" cy="92" rx="4" ry="7" fill="#29334a"/>',
  bird: '<ellipse cx="161" cy="69" rx="9" ry="12" fill="#fff"/><ellipse cx="163" cy="70" rx="4" ry="7" fill="#29334a"/><path d="m172 79 28 2-25 10"/>',
  reptile: '<ellipse cx="180" cy="101" rx="8" ry="10" fill="#fff"/><ellipse cx="182" cy="102" rx="4" ry="6" fill="#29334a"/><path d="m187 117 17 3-16 6"/>',
  elephant: '<ellipse cx="164" cy="75" rx="8" ry="11" fill="#fff"/><ellipse cx="165" cy="76" rx="4" ry="6" fill="#29334a"/><path d="M163 102q10 6 8 17m-5-13q10 7 8 17"/>',
  horse: '<ellipse cx="179" cy="82" rx="7" ry="10" fill="#fff"/><ellipse cx="180" cy="83" rx="3" ry="6" fill="#29334a"/><ellipse cx="196" cy="103" rx="5" ry="3"/>',
  snake: '<circle cx="168" cy="49" r="5" fill="#29334a"/><path d="m177 60 15 4-13 7"/>',
  amphibian: '<circle cx="75" cy="78" r="5" fill="#29334a"/><circle cx="143" cy="78" r="5" fill="#29334a"/><path d="M94 118q14 12 28 0"/>',
  whale: '<circle cx="70" cy="91" r="5" fill="#29334a"/><path d="m94 67 15-12 16 10m-36 57q20 11 39 0"/>',
  octopus: '<circle cx="96" cy="82" r="5" fill="#29334a"/><circle cx="124" cy="82" r="5" fill="#29334a"/>',
  crab: '<circle cx="92" cy="103" r="5" fill="#29334a"/><circle cx="128" cy="103" r="5" fill="#29334a"/><path d="M87 118q23 13 46 0"/>',
  jellyfish: '<circle cx="91" cy="78" r="4" fill="#29334a"/><circle cx="130" cy="78" r="4" fill="#29334a"/><path d="M99 95q11 8 22 0"/>',
  insect: '<circle cx="100" cy="64" r="5" fill="#29334a"/><circle cx="116" cy="64" r="5" fill="#29334a"/>',
};

const bellies = {
  mammal: '<path class="animal-belly" d="M65 119Q105 95 147 119Q143 151 106 157Q72 151 65 119Z"/>',
  rabbit: '<path class="animal-belly" d="M66 129Q105 105 145 129Q138 155 106 160Q75 155 66 129Z"/>',
  fish: '<path class="animal-belly" d="M64 110Q107 139 151 110Q136 137 108 139Q79 136 64 110Z"/>',
  bird: '<path class="animal-belly" d="M66 119Q106 96 145 119Q137 146 106 151Q76 146 66 119Z"/>',
  reptile: '<path class="animal-belly" d="M62 119Q106 98 150 119Q141 149 106 154Q72 149 62 119Z"/>',
  elephant: '<path class="animal-belly" d="M57 124Q99 99 139 124Q132 153 99 160Q66 153 57 124Z"/>',
  horse: '<path class="animal-belly" d="M69 121Q111 99 151 119Q143 147 111 153Q79 147 69 121Z"/>',
  amphibian: '<path class="animal-belly" d="M71 126Q108 103 145 126Q138 150 108 155Q79 150 71 126Z"/>',
  whale: '<path class="animal-belly" d="M56 118Q103 92 148 115Q137 145 105 150Q72 144 56 118Z"/>',
};

const markings = {
  singa: '<path d="M137 57q18-21 39-8m-44 20q-15-14-22-2m60 56q-14 16-31 14"/>',
  jerapah: '<path d="m105 76 4-14 8 12m8 5 5-15 8 13m-39 24 7-12 9 10m21 3 7-13 8 13"/>',
  zebra: '<path d="m82 82 15 15m-5-25 16 15m4-15 15 15m-33 28 15 13m7-16 17 15m12-54 10-11m-6 24 14-12"/>',
  panda: '<ellipse cx="155" cy="75" rx="8" ry="11" fill="#29334a"/><ellipse cx="173" cy="75" rx="8" ry="11" fill="#29334a"/>',
  landak: '<path d="m59 94-12-16m24 5-8-21m23 16-2-24m18 23 5-25m13 28 13-22m3 30 18-18"/>',
  badak: '<path d="m183 75 26-22-13 30"/>',
  buaya: '<path d="m51 93-16-10 16 22-15 7 19 4m50-30 11 9m15-10 11 10m16-9 12 9"/>',
  dinosaurus: '<path d="m58 82 13-19 12 16 14-24 14 23 15-20 12 21"/>',
  "kupu-kupu": '<path d="M106 93Q72 47 58 76q-8 21 38 35m16-18q34-46 48-17 8 21-38 35m-15-24q-27 32-39 15m54-15q27 32 39 15"/>',
  lebah: '<path d="M91 78v64m17-69v75m18-69v65"/>',
  merak: '<path d="M104 94Q58 43 55 72q-3 22 41 36m15-14q46-51 49-22 3 22-41 36"/>',
};

export function createAnimalSketch(animal) {
  const body = drawings[animal.kind] || drawings.mammal;
  const face = faces[animal.kind] || faces.mammal;
  const belly = bellies[animal.kind] || "";
  const detail = markings[animal.name] || "";
  return '<svg class="animal-sketch" viewBox="0 0 220 190" role="img" aria-label="Sketsa ' + animal.name + '">' +
    '<g stroke="#111827" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="#fff">' +
    body + belly + face + detail + '</g></svg>';
}
