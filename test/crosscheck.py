# Independent re-implementation of per-patient gain and cost for three regimens, to check engine.js
import math
def rly(lam,T=10,d=0.03):
    k=lam+math.log(1+d); return (1-math.exp(-k*T))/k
def gain(med,hr,att=0.85,u=0.75):
    lc=math.log(2)/(med/12); lt=lc*hr**att; return u*(rly(lt)-rly(lc))
cyc=lambda months,wk: months*(365.25/12/7)/wk
# pembro 200 q3w originator lung: 2 vials x $2000, 9 months, admin 25, test 200
print('nsclc_L_o', round(cyc(9,3)*(4000+25)+200), round(gain(13.4,0.62),3))
# biosimilar nivo 20mg q3w, one 40mg vial 13950/88, 6 months
print('hn_low_b ', round(cyc(6,3)*(13950/88+25)), round(gain(6.7,0.545),3))
# DELII 20 mg q2w biosimilar, 3 months
print('l2_low_b ', round(cyc(3,2)*(13950/88+25)), round(gain(4.70,0.80),3))
