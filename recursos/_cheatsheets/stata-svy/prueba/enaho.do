import delimited "sumaria_p.csv", clear case(preserve) delimiters(";")
gen peso_personas = FACTOR07*MIEPERHO
gen pobre = POBREZA<=2
gen urbano = ESTRATO<=5
svyset CONGLOME [pw=peso_personas], strata(ESTRATO) singleunit(centered)
svy: mean pobre
svy: mean pobre, over(urbano)
