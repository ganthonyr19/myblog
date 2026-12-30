use rech0, clear
save h0, replace
import delimited "rech6.csv", clear case(preserve)
rename HC0 HVIDX
merge 1:1 HHID HVIDX using rech1, keep(match) nogenerate
merge m:1 HHID using h0, keep(match) nogenerate
count if missing(HC70)
count if HC70 >= 9990
gen trampa = HC70 >= 9990
count if trampa==1
gen ok = HC70 >= 9990 & !missing(HC70)
count if ok==1
gen peso = HV005/1000000
gen anemia = HC57A<=3 if HC57A<9
gen objetivo = HC1>=6 & HC1<=35 & HV103==1 & HC57A<=4
keep if objetivo==1
collapse (mean) anemia [pw=peso], by(HV024 HV025)
list in 1/4
reshape wide anemia, i(HV024) j(HV025)
list in 1/3
