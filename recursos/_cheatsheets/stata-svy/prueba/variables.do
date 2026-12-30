use rech0, clear
save h0, replace
import delimited "rech6.csv", clear case(preserve)
rename HC0 HVIDX
merge 1:1 HHID HVIDX using rech1, keep(match) nogenerate
merge m:1 HHID using h0, keep(match) nogenerate
egen n_ninos = count(HVIDX), by(HHID)
summarize n_ninos
gen edad_g = 1 if HC1 < 12
replace edad_g = 2 if HC1 >= 12 & HC1 < 24
replace edad_g = 3 if HC1 >= 24 & HC1 < .
tab edad_g
label define area 1 "Urbana" 2 "Rural"
label values HV025 area
tab HV025
gen peso = HV005/1000000
gen anemia = HC57A<=3 if HC57A<9
gen objetivo = HC1>=6 & HC1<=35 & HV103==1 & HC57A<=4
svyset HV001 [pw=peso], strata(HV022) singleunit(centered)
svy, subpop(objetivo): logistic anemia ib2.HV025 HC1
