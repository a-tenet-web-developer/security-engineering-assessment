const rows = [
"rupluboasbplsopuwplboowwu",
"rlbslbrwslwunlnpanualuowr",
"puoupbuowsuswobbbuosronsu",
"sobbbwrolaossarspuspauuob",
"puwlrbpbsbasnppwonobpbalr",
"anpalbowpunbuunannwlssuar",
"abpwulnowslwlouunawrlsprn",
"nrbllsopnuslolpanlwnnaluw",
"rowronnwbwuusaoularwrasra",
"aubrlrasbupwbblnluslrlpsa",
"bbbnurspownuurwullopaosbr",
"ablbabaupaaobpubopausnswo",
"bpslunlnbbwpnnoplalrpnnww",
"pslspbnsoauplooaununpourl",
"rwlwsalpsuaronplpwubpalww",
"owsaluppuwanaonwbrolnuobn",
"lbblusnussaurobbsorolbbob",
"rpnwsblunlnrunlsaaourosrb",
"uunworpbnlunrrrblporrwubn",
"wwlrrnorspnplonrwsrnwupub"
];

for (let col = 0; col < rows[0].length; col++) {
  let s = "";

  for (let row = 0; row < rows.length; row++) {
    s += rows[row][col];
  }

  console.log(col, s);
}