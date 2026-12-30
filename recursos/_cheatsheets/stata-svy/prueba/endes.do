import delimited "rech1.csv", clear case(preserve)
save rech1, replace
import delimited "rech0.csv", clear case(preserve)
save rech0, replace
import delimited "rech6.csv", clear case(preserve)
rename HC0 HVIDX
merge 1:1 HHID HVIDX using rech1
tab _merge
keep if _merge==3
drop _merge
merge m:1 HHID using rech0, keep(match) nogenerate
count
gen peso = HV005/1000000
gen anemia = HC57A<=3 if HC57A<9
gen objetivo = HC1>=6 & HC1<=35 & HV103==1 & HC57A<=4
svyset HV001 [pw=peso], strata(HV022) singleunit(centered)
svy, subpop(objetivo): mean anemia
svy, subpop(objetivo): mean anemia, over(HV025)
svy, subpop(objetivo): proportion anemia
svy, subpop(objetivo): logistic anemia i.HV025 HC1
svy, subpop(objetivo): poisson anemia i.HV025 HC1, irr
svy, subpop(objetivo): tabulate HV025 anemia, row ci percent
svy, subpop(objetivo): total anemia
estat effects
