/* Dữ liệu tra cứu tương tác thuốc – thực phẩm – bệnh (biên soạn 12/2026).
   Mức độ: 4 = chống chỉ định/tránh phối hợp · 3 = nghiêm trọng · 2 = trung bình · 1 = nhẹ/lưu ý.
   Vế thuốc: "id" = một hoạt chất, "@nhom" = cả nhóm. */
window.TT_DATA = {
ver: '1.0 – 12/2026',
/* [id, tên hiển thị, tên gốc tiếng Anh (tra FDA), các nhóm, bí danh/biệt dược (phân cách bằng dấu phẩy), đường dùng: 'e' = nhỏ mắt] */
drugs: [
['paracetamol','Paracetamol','acetaminophen','para','acetaminophen,panadol,efferalgan,hapacol,tylenol,partamol'],
['aspirin','Aspirin','aspirin','aspirin antiplt','acetylsalicylic,acid acetylsalicylic,aspegic,aspirin 81,aspilets'],
['ibuprofen','Ibuprofen','ibuprofen','nsaid','advil,brufen,gofen'],
['diclofenac','Diclofenac','diclofenac','nsaid','voltaren'],
['meloxicam','Meloxicam','meloxicam','nsaid','mobic'],
['piroxicam','Piroxicam','piroxicam','nsaid','feldene'],
['naproxen','Naproxen','naproxen','nsaid',''],
['ketorolac','Ketorolac (uống/tiêm)','ketorolac','nsaid','toradol'],
['celecoxib','Celecoxib','celecoxib','nsaid cox2','celebrex'],
['etoricoxib','Etoricoxib','','nsaid cox2','arcoxia'],
['tramadol','Tramadol','tramadol','opioid serot cns_dep','tramal'],
['codeine','Codein','codeine','opioid cns_dep','codein,terpin codein'],
['morphine','Morphin','morphine','opioid cns_dep','morphin'],
['fentanyl','Fentanyl','fentanyl','opioid cns_dep',''],
['pethidine','Pethidin','meperidine','opioid serot cns_dep','dolargan,meperidin'],
['methadone','Methadon','methadone','opioid qt cns_dep','methadon'],
['warfarin','Warfarin','warfarin','anticoag vka','coumadin'],
['acenocoumarol','Acenocoumarol','','anticoag vka','sintrom,acenocoumarin'],
['rivaroxaban','Rivaroxaban','rivaroxaban','anticoag doac','xarelto'],
['apixaban','Apixaban','apixaban','anticoag doac','eliquis'],
['dabigatran','Dabigatran','dabigatran','anticoag doac','pradaxa'],
['heparin','Heparin','heparin','anticoag','heparin natri'],
['enoxaparin','Enoxaparin','enoxaparin','anticoag','lovenox'],
['clopidogrel','Clopidogrel','clopidogrel','antiplt','plavix'],
['ticagrelor','Ticagrelor','ticagrelor','antiplt','brilinta'],
['amiodarone','Amiodaron','amiodarone','qt mod3a4','cordarone,amiodarone'],
['digoxin','Digoxin','digoxin','digoxin','digoxine'],
['sotalol','Sotalol','sotalol','bb bbns qt',''],
['propranolol','Propranolol','propranolol','bb bbns','inderal'],
['metoprolol','Metoprolol','metoprolol','bb','betaloc'],
['bisoprolol','Bisoprolol','bisoprolol','bb','concor'],
['atenolol','Atenolol','atenolol','bb','tenormin'],
['carvedilol','Carvedilol','carvedilol','bb bbns','dilatrend'],
['nebivolol','Nebivolol','nebivolol','bb','nebilet'],
['verapamil','Verapamil','verapamil','ccbn mod3a4','isoptin'],
['diltiazem','Diltiazem','diltiazem','ccbn mod3a4','tildiem,herbesser'],
['amlodipine','Amlodipin','amlodipine','ccbd','amlor,norvasc,amlodipin'],
['nifedipine','Nifedipin','nifedipine','ccbd','adalat,nifedipin'],
['felodipine','Felodipin','felodipine','ccbd','plendil,felodipin'],
['nitroglycerin','Nitroglycerin','nitroglycerin','nitrate','nitromint,natispray,glyceryl trinitrat'],
['isosorbide','Isosorbid (mono/dinitrat)','isosorbide mononitrate','nitrate','imdur,ismn,isosorbid dinitrat,risordan,biresort'],
['enalapril','Enalapril','enalapril','acei','renitec,ednyt'],
['perindopril','Perindopril','perindopril','acei','coversyl'],
['lisinopril','Lisinopril','lisinopril','acei','zestril'],
['captopril','Captopril','captopril','acei',''],
['imidapril','Imidapril','','acei','tanatril'],
['losartan','Losartan','losartan','arb','cozaar'],
['valsartan','Valsartan','valsartan','arb','diovan'],
['telmisartan','Telmisartan','telmisartan','arb','micardis'],
['irbesartan','Irbesartan','irbesartan','arb','aprovel'],
['spironolactone','Spironolacton','spironolactone','ksparing','aldactone,verospiron,spironolacton'],
['eplerenone','Eplerenon','eplerenone','ksparing','inspra'],
['furosemide','Furosemid','furosemide','loop','lasix,furosemid'],
['hctz','Hydroclorothiazid','hydrochlorothiazide','thiazide','hctz,hydrochlorothiazide'],
['indapamide','Indapamid','indapamide','thiazide','natrilix'],
['kcl','Kali clorid','potassium chloride','kcl','kaleorid,kali clorid,kcl'],
['simvastatin','Simvastatin','simvastatin','statin st3a4','zocor'],
['lovastatin','Lovastatin','lovastatin','statin st3a4',''],
['atorvastatin','Atorvastatin','atorvastatin','statin','lipitor'],
['rosuvastatin','Rosuvastatin','rosuvastatin','statin','crestor'],
['fenofibrate','Fenofibrat','fenofibrate','fibrate','lipanthyl'],
['gemfibrozil','Gemfibrozil','gemfibrozil','fibrate','lopid'],
['metformin','Metformin','metformin','metformin','glucophage,panfor'],
['gliclazide','Gliclazid','','su','diamicron,gliclazid'],
['glimepiride','Glimepirid','glimepiride','su','amaryl'],
['glibenclamide','Glibenclamid','glyburide','su','daonil,glyburide'],
['insulin','Insulin','insulin','insulin','lantus,mixtard,novomix,humulin,levemir,novorapid,toujeo'],
['pioglitazone','Pioglitazon','pioglitazone','tzd','actos'],
['prednisolone','Prednisolon (uống/tiêm)','prednisolone','cortico','prednisolon,hydrocolacyl'],
['methylpred','Methylprednisolon','methylprednisolone','cortico','medrol,solu-medrol,depo-medrol,methylprednisolon'],
['dexamethasone','Dexamethason (uống/tiêm)','dexamethasone','cortico','dexamethason'],
['hydrocortisone','Hydrocortison','hydrocortisone','cortico','hydrocortison'],
['omeprazole','Omeprazol','omeprazole','ppi c19','losec,omeprazol'],
['esomeprazole','Esomeprazol','esomeprazole','ppi c19','nexium,esomeprazol'],
['pantoprazole','Pantoprazol','pantoprazole','ppi','pantoloc,pantoprazol'],
['lansoprazole','Lansoprazol','lansoprazole','ppi','lansoprazol'],
['rabeprazole','Rabeprazol','rabeprazole','ppi','pariet'],
['antacid','Thuốc kháng acid (nhôm/magie)','aluminum hydroxide','polyval','maalox,phosphalugel,gaviscon,alusi,nhom hydroxyd,magie hydroxyd,kremil'],
['sucralfate','Sucralfat','sucralfate','polyval','venter,sucralfat'],
['domperidone','Domperidon','','qt','motilium,domperidon'],
['metoclopramide','Metoclopramid','metoclopramide','antidopa','primperan,metoclopramid'],
['ondansetron','Ondansetron','ondansetron','qt','zofran'],
['amoxicillin','Amoxicilin','amoxicillin','penicillin','augmentin,amoxicilin,clamoxyl,klamentin'],
['ceftriaxone','Ceftriaxon','ceftriaxone','ceftri','rocephin,ceftriaxon'],
['calcium_iv','Canxi tiêm (gluconat/clorid)','calcium gluconate','calcium_iv','canxi gluconat,calci clorid,calcium chloride'],
['meropenem','Meropenem / imipenem','meropenem','carbapenem','meronem,imipenem,tienam'],
['azithromycin','Azithromycin','azithromycin','macrolide qt','zithromax'],
['clarithromycin','Clarithromycin','clarithromycin','macrolide qt st3a4i','klacid'],
['erythromycin','Erythromycin','erythromycin','macrolide qt st3a4i',''],
['ciprofloxacin','Ciprofloxacin','ciprofloxacin','fq','ciprobay,cipro'],
['levofloxacin','Levofloxacin (uống/tiêm)','levofloxacin','fq qt','tavanic'],
['moxifloxacin','Moxifloxacin (uống/tiêm)','moxifloxacin','fq qt','avelox'],
['ofloxacin','Ofloxacin (uống)','ofloxacin','fq',''],
['doxycycline','Doxycyclin','doxycycline','tetra','doxycyclin,vibramycin'],
['tetracycline','Tetracyclin (uống)','tetracycline','tetra','tetracyclin'],
['gentamicin','Gentamicin','gentamicin','aminog',''],
['amikacin','Amikacin','amikacin','aminog',''],
['cotrim','Cotrimoxazol (sulfamethoxazol + trimethoprim)','sulfamethoxazole and trimethoprim','tmp','biseptol,bactrim,cotrimoxazol,sulfamethoxazol,trimethoprim'],
['metronidazole','Metronidazol','metronidazole','metro','flagyl,metronidazol'],
['tinidazole','Tinidazol','tinidazole','metro','tinidazol'],
['fluconazole','Fluconazol','fluconazole','azole qt mod3a4','diflucan,fluconazol'],
['ketoconazole','Ketoconazol (uống)','ketoconazole','azole st3a4i','nizoral,ketoconazol'],
['itraconazole','Itraconazol','itraconazole','azole st3a4i','sporal,itraconazol'],
['rifampicin','Rifampicin','rifampin','inducer','rifampin'],
['isoniazid','Isoniazid','isoniazid','inh','rimifon'],
['ethambutol','Ethambutol','ethambutol','ethambutol',''],
['linezolid','Linezolid','linezolid','serot maoi_like','zyvox'],
['nitrofurantoin','Nitrofurantoin','nitrofurantoin','nitrofur',''],
['acyclovir','Acyclovir (uống)','acyclovir','','zovirax,aciclovir'],
['hcq','Hydroxychloroquin','hydroxychloroquine','hcq qt','plaquenil'],
['chloroquine','Cloroquin','chloroquine','hcq qt','cloroquin,nivaquine'],
['diazepam','Diazepam','diazepam','benzo cns_dep','seduxen,valium'],
['alprazolam','Alprazolam','alprazolam','benzo cns_dep','xanax'],
['lorazepam','Lorazepam','lorazepam','benzo cns_dep',''],
['midazolam','Midazolam','midazolam','benzo cns_dep','hypnovel'],
['zolpidem','Zolpidem','zolpidem','cns_dep','stilnox'],
['fluoxetine','Fluoxetin','fluoxetine','ssri serot d6i','prozac,fluoxetin'],
['paroxetine','Paroxetin','paroxetine','ssri serot d6i','deroxat,paxil'],
['sertraline','Sertralin','sertraline','ssri serot','zoloft,sertralin'],
['escitalopram','Escitalopram','escitalopram','ssri serot qt','lexapro'],
['citalopram','Citalopram','citalopram','ssri serot qt',''],
['venlafaxine','Venlafaxin','venlafaxine','snri serot','efexor'],
['amitriptyline','Amitriptylin','amitriptyline','tca serot antichol cns_dep qt','elavil'],
['mirtazapine','Mirtazapin','mirtazapine','cns_dep','remeron'],
['selegiline','Selegilin','selegiline','maoi','jumex'],
['haloperidol','Haloperidol','haloperidol','antipsy qt antidopa cns_dep','haldol'],
['olanzapine','Olanzapin','olanzapine','antipsy cns_dep','zyprexa'],
['quetiapine','Quetiapin','quetiapine','antipsy qt cns_dep','seroquel'],
['sulpiride','Sulpirid','','antipsy antidopa','dogmatil'],
['chlorpromazine','Clorpromazin','chlorpromazine','antipsy qt antichol cns_dep','aminazin'],
['carbamazepine','Carbamazepin','carbamazepine','inducer aed','tegretol'],
['phenytoin','Phenytoin','phenytoin','inducer aed','dilantin'],
['phenobarbital','Phenobarbital','phenobarbital','inducer cns_dep aed','gardenal'],
['valproate','Acid valproic / valproat','valproic acid','valproate aed','depakine,depakote,valproat'],
['topiramate','Topiramat','topiramate','topiramate aed','topamax'],
['gabapentin','Gabapentin','gabapentin','cns_dep','neurontin'],
['pregabalin','Pregabalin','pregabalin','cns_dep','lyrica'],
['lithium','Lithi carbonat','lithium','lithium','lithium'],
['bupropion','Bupropion','bupropion','seizure','wellbutrin'],
['sumatriptan','Sumatriptan','sumatriptan','triptan serot','imigran'],
['ergotamine','Ergotamin','ergotamine','ergot','cafergot'],
['chlorphenamine','Clorpheniramin','chlorpheniramine','ah1 antichol cns_dep','clorpheniramin,chlorpheniramine,clorphenamin'],
['diphenhydramine','Diphenhydramin','diphenhydramine','ah1 antichol cns_dep','nautamine,dimedrol'],
['promethazine','Promethazin','promethazine','ah1 antichol cns_dep','phenergan,pipolphen'],
['hydroxyzine','Hydroxyzin','hydroxyzine','ah1 cns_dep qt','atarax'],
['cetirizine','Cetirizin','cetirizine','','zyrtec'],
['loratadine','Loratadin','loratadine','','clarityne'],
['butylscopolamine','Butylscopolamin / hyoscin','scopolamine','antichol','buscopan,hyoscin'],
['oxybutynin','Oxybutynin','oxybutynin','antichol','driptane'],
['trihexyphenidyl','Trihexyphenidyl','trihexyphenidyl','antichol','artane'],
['theophylline','Theophylin','theophylline','theo','theostat,theophylin'],
['salbutamol','Salbutamol','albuterol','beta2','ventolin,albuterol'],
['pseudoephedrine','Pseudoephedrin','pseudoephedrine','sympath','sudafed,decolgen,actifed'],
['methotrexate','Methotrexat','methotrexate','mtx','methotrexat'],
['allopurinol','Allopurinol','allopurinol','allopurinol','zyloric'],
['azathioprine','Azathioprin','azathioprine','aza','imurel'],
['colchicine','Colchicin','colchicine','colchicine','colchicin'],
['ciclosporin','Ciclosporin (uống/tiêm)','cyclosporine','cni','sandimmun,neoral'],
['tacrolimus','Tacrolimus','tacrolimus','cni','prograf'],
['levothyroxine','Levothyroxin','levothyroxine','levothyrox','euthyrox,levothyrox,berlthyrox'],
['alendronate','Alendronat','alendronate','bisphos','fosamax'],
['iron','Sắt (uống)','ferrous sulfate','polyval iron','thuoc sat,vien sat,tardyferon,ferrovit,sat sulfat,sat fumarat,bo sung sat'],
['calcium','Canxi (uống)','calcium carbonate','polyval','canxi,calci,calcium'],
['zinc','Kẽm (uống)','zinc sulfate','polyval','kem sulfat,vien kem,zinc,bo sung kem'],
['tamsulosin','Tamsulosin','tamsulosin','alpha1','harnal,omnic'],
['alfuzosin','Alfuzosin','alfuzosin','alpha1','xatral'],
['doxazosin','Doxazosin','doxazosin','alpha1','cardura'],
['sildenafil','Sildenafil','sildenafil','pde5','viagra'],
['tadalafil','Tadalafil','tadalafil','pde5','cialis'],
['isotretinoin','Isotretinoin','isotretinoin','retinoid','acnotin,roaccutane'],
['tamoxifen','Tamoxifen','tamoxifen','tamox','nolvadex'],
['oc','Thuốc tránh thai (ethinylestradiol)','ethinyl estradiol','oc','thuoc tranh thai,ethinylestradiol,marvelon,rigevidon,newchoice'],
['misoprostol','Misoprostol','misoprostol','miso','cytotec'],
['acetazolamide','Acetazolamid (uống)','acetazolamide','cai','diamox,acetazolamid'],
/* ---------- Thuốc nhỏ mắt ---------- */
['timolol_e','Timolol nhỏ mắt','timolol','bbeye bbns','timoptol,timolol maleat','e'],
['betaxolol_e','Betaxolol nhỏ mắt','betaxolol','bbeye','betoptic','e'],
['latanoprost','Latanoprost nhỏ mắt','latanoprost','pga','xalatan','e'],
['travoprost','Travoprost nhỏ mắt','travoprost','pga','travatan','e'],
['bimatoprost','Bimatoprost nhỏ mắt','bimatoprost','pga','lumigan','e'],
['tafluprost','Tafluprost nhỏ mắt','tafluprost','pga','taflotan','e'],
['brimonidine','Brimonidin nhỏ mắt','brimonidine','a2eye','alphagan','e'],
['dorzolamide','Dorzolamid nhỏ mắt','dorzolamide','caieye','trusopt','e'],
['brinzolamide','Brinzolamid nhỏ mắt','brinzolamide','caieye','azopt','e'],
['pilocarpine','Pilocarpin nhỏ mắt','pilocarpine','miotic','isopto carpine','e'],
['atropine_e','Atropin nhỏ mắt','atropine','cyclo antichol','atropin nho mat,atropin 1%,atropin 0.01%','e'],
['cyclopentolate','Cyclopentolat nhỏ mắt','cyclopentolate','cyclo antichol','cyclogyl','e'],
['tropicamide','Tropicamid nhỏ mắt','tropicamide','mydr antichol','mydriacyl,mydrin-m','e'],
['phenylephrine_e','Phenylephrin nhỏ mắt','phenylephrine','sympath mydrp','phenylephrin','e'],
['pred_e','Prednisolon acetat nhỏ mắt','prednisolone acetate','corteye','pred forte,predforte','e'],
['dexa_e','Dexamethason nhỏ mắt','dexamethasone','corteye','maxidex,dexamethason nho mat','e'],
['fml','Fluorometholon nhỏ mắt','fluorometholone','corteye','fml,flumetholon','e'],
['loteprednol','Loteprednol nhỏ mắt','loteprednol','corteye','lotemax','e'],
['moxi_e','Moxifloxacin nhỏ mắt','moxifloxacin','fqeye','vigamox,moxifloxacin nho mat','e'],
['levo_e','Levofloxacin nhỏ mắt','levofloxacin','fqeye','cravit,levofloxacin nho mat','e'],
['oflox_e','Ofloxacin nhỏ mắt','ofloxacin','fqeye','oflovid,ofloxacin nho mat','e'],
['tobra_e','Tobramycin nhỏ mắt','tobramycin','agyeye','tobrex','e'],
['chloramph_e','Cloramphenicol nhỏ mắt','chloramphenicol','chloramph','cloraxin,cloramphenicol','e'],
['natamycin','Natamycin nhỏ mắt','natamycin','','natacyn','e'],
['ketorolac_e','Ketorolac nhỏ mắt','ketorolac','nsaideye','acular','e'],
['nepafenac','Nepafenac nhỏ mắt','nepafenac','nsaideye','nevanac','e'],
['bromfenac','Bromfenac nhỏ mắt','bromfenac','nsaideye','bronuck','e'],
['cyclosporin_e','Ciclosporin nhỏ mắt','cyclosporine','','restasis,ikervis','e'],
['olopatadine','Olopatadin nhỏ mắt','olopatadine','','pataday,patanol','e'],
['naphazoline','Naphazolin nhỏ mắt','naphazoline','sympath','v.rohto,naphazolin,naphcon','e'],
['tetracaine','Tetracain nhỏ mắt (gây tê)','tetracaine','anesteye','tetracain,dicain','e'],
['tears','Nước mắt nhân tạo (hyaluronat…)','','','sanlein,vismed,systane,refresh,natri hyaluronat','e']
],
/* Biệt dược phối hợp: [tên, danh sách id thành phần, bí danh] */
combos: [
['Cosopt (dorzolamid + timolol)',['dorzolamide','timolol_e'],'cosopt'],
['Combigan (brimonidin + timolol)',['brimonidine','timolol_e'],'combigan'],
['Xalacom (latanoprost + timolol)',['latanoprost','timolol_e'],'xalacom'],
['Azarga (brinzolamid + timolol)',['brinzolamide','timolol_e'],'azarga'],
['Tobradex (tobramycin + dexamethason)',['tobra_e','dexa_e'],'tobradex'],
['Mydrin-P (tropicamid + phenylephrin)',['tropicamide','phenylephrine_e'],'mydrin-p,mydrin p'],
['Ultracet (tramadol + paracetamol)',['tramadol','paracetamol'],'ultracet,tramadol paracetamol'],
['Efferalgan codein (paracetamol + codein)',['paracetamol','codeine'],'efferalgan codein,paracetamol codein'],
['Decolgen (paracetamol + pseudoephedrin + clorpheniramin)',['paracetamol','pseudoephedrine','chlorphenamine'],'decolgen forte'],
['Coveram (perindopril + amlodipin)',['perindopril','amlodipine'],'coveram'],
['Exforge (valsartan + amlodipin)',['valsartan','amlodipine'],'exforge'],
['Micardis Plus (telmisartan + HCTZ)',['telmisartan','hctz'],'micardis plus'],
['Janumet / Galvus Met (… + metformin)',['metformin'],'janumet,galvus met']
],
/* Tên nhóm để hiển thị + từ khóa tiếng Anh dò trong tờ HDSD FDA */
cls: {
nsaid:['NSAID (thuốc chống viêm không steroid)','NSAID|nonsteroidal anti-inflammatory'],
cox2:['NSAID ức chế chọn lọc COX-2',''],
aspirin:['Aspirin','aspirin|salicylate'],
antiplt:['Thuốc chống kết tập tiểu cầu','antiplatelet|platelet aggregation inhibitor|clopidogrel'],
anticoag:['Thuốc chống đông','anticoagulant|warfarin'],
vka:['Thuốc kháng vitamin K','warfarin|vitamin K antagonist|coumarin'],
doac:['Thuốc chống đông đường uống thế hệ mới','rivaroxaban|apixaban|dabigatran'],
opioid:['Opioid','opioid'],
serot:['Thuốc tăng serotonin','serotonergic|serotonin syndrome'],
cns_dep:['Thuốc ức chế thần kinh trung ương','CNS depressant'],
qt:['Thuốc kéo dài khoảng QT','QT prolong|QTc'],
mod3a4:['Thuốc ức chế CYP3A4 mức vừa','moderate CYP3A4 inhibitor|CYP3A4 inhibitor'],
st3a4i:['Thuốc ức chế mạnh CYP3A4','strong CYP3A4 inhibitor|CYP3A4 inhibitor'],
st3a4:['Statin chuyển hóa qua CYP3A4 (simvastatin, lovastatin)',''],
statin:['Statin','HMG-CoA reductase inhibitor|statin'],
fibrate:['Fibrat','fibrate|gemfibrozil|fenofibrate'],
digoxin:['Digoxin','digoxin|digitalis|cardiac glycoside'],
bb:['Thuốc chẹn beta (toàn thân)','beta-blocker|beta blocker|beta-adrenergic blocking'],
bbns:['Thuốc chẹn beta không chọn lọc','nonselective beta|beta-blocker'],
bbeye:['Thuốc chẹn beta nhỏ mắt','beta-blocker|beta-adrenergic blocking'],
ccbn:['Chẹn kênh canxi non-DHP (verapamil, diltiazem)','calcium channel blocker|verapamil|diltiazem'],
ccbd:['Chẹn kênh canxi nhóm DHP','calcium channel blocker|dihydropyridine'],
nitrate:['Nitrat','nitrate|nitroglycerin|isosorbide'],
pde5:['Thuốc ức chế PDE5','PDE5|phosphodiesterase type 5|sildenafil|tadalafil'],
acei:['Thuốc ức chế men chuyển (ACEI)','ACE inhibitor|angiotensin converting enzyme'],
arb:['Thuốc chẹn thụ thể angiotensin (ARB)','angiotensin receptor blocker|angiotensin II receptor'],
ksparing:['Lợi tiểu giữ kali','potassium-sparing|spironolactone|eplerenone'],
kcl:['Chế phẩm bổ sung kali','potassium supplement|potassium chloride'],
loop:['Lợi tiểu quai','loop diuretic|furosemide'],
thiazide:['Lợi tiểu thiazid','thiazide'],
metformin:['Metformin','metformin'],
su:['Sulfonylure','sulfonylurea'],
insulin:['Insulin','insulin'],
tzd:['Glitazon','thiazolidinedione|pioglitazone'],
cortico:['Corticoid toàn thân','corticosteroid'],
ppi:['Thuốc ức chế bơm proton (PPI)','proton pump inhibitor'],
c19:['PPI ức chế CYP2C19 (omeprazol, esomeprazol)','omeprazole|esomeprazole|CYP2C19 inhibitor'],
polyval:['Chế phẩm chứa cation đa hóa trị (Al, Mg, Ca, Fe, Zn)','antacid|polyvalent cation|multivalent cation|iron|calcium|magnesium|aluminum|zinc'],
iron:['Sắt','iron'],
antidopa:['Thuốc đối kháng dopamin','dopamine antagonist'],
penicillin:['Penicilin','penicillin'],
ceftri:['Ceftriaxon','ceftriaxone'],
calcium_iv:['Canxi đường tiêm','calcium-containing|intravenous calcium'],
carbapenem:['Carbapenem','carbapenem|meropenem|imipenem'],
macrolide:['Macrolid','macrolide|clarithromycin|erythromycin'],
fq:['Fluoroquinolon (toàn thân)','fluoroquinolone|quinolone'],
tetra:['Tetracyclin','tetracycline|doxycycline'],
aminog:['Aminoglycosid','aminoglycoside'],
tmp:['Trimethoprim / cotrimoxazol','trimethoprim|sulfamethoxazole'],
metro:['Nitroimidazol (metronidazol, tinidazol)','metronidazole|disulfiram'],
azole:['Thuốc kháng nấm nhóm azol','azole antifungal|ketoconazole|itraconazole|fluconazole'],
inducer:['Thuốc cảm ứng enzym gan','CYP3A4 inducer|CYP3A inducer|enzyme inducer|rifampin|carbamazepine|phenytoin'],
inh:['Isoniazid','isoniazid'],
ethambutol:['Ethambutol','ethambutol'],
maoi_like:['Thuốc có tác dụng ức chế MAO','MAO inhibitor|monoamine oxidase'],
maoi:['Thuốc ức chế MAO (IMAO)','MAO inhibitor|MAOI|monoamine oxidase inhibitor'],
nitrofur:['Nitrofurantoin','nitrofurantoin'],
hcq:['Thuốc nhóm 4-aminoquinolin','hydroxychloroquine|chloroquine|antimalarial'],
benzo:['Benzodiazepin','benzodiazepine'],
ssri:['Thuốc chống trầm cảm SSRI','SSRI|selective serotonin reuptake inhibitor'],
snri:['Thuốc chống trầm cảm SNRI','SNRI|serotonin and norepinephrine reuptake'],
tca:['Thuốc chống trầm cảm 3 vòng','tricyclic antidepressant'],
d6i:['Thuốc ức chế mạnh CYP2D6 (fluoxetin, paroxetin)','CYP2D6 inhibitor|fluoxetine|paroxetine'],
antipsy:['Thuốc chống loạn thần','antipsychotic|neuroleptic'],
aed:['Thuốc chống động kinh','anticonvulsant|antiepileptic'],
valproate:['Valproat','valproate|valproic'],
topiramate:['Topiramat','topiramate'],
lithium:['Lithi','lithium'],
seizure:['Bupropion','bupropion'],
triptan:['Triptan','triptan|sumatriptan'],
ergot:['Dẫn chất nấm cựa gà','ergot|ergotamine'],
ah1:['Kháng histamin H1 thế hệ 1','antihistamine'],
antichol:['Thuốc kháng cholinergic','anticholinergic|antimuscarinic'],
theo:['Theophylin','theophylline'],
beta2:['Thuốc cường beta-2','beta-agonist|beta2-agonist|albuterol'],
sympath:['Thuốc cường giao cảm','sympathomimetic|vasoconstrictor|pressor'],
mtx:['Methotrexat','methotrexate'],
allopurinol:['Allopurinol','allopurinol'],
aza:['Azathioprin','azathioprine|mercaptopurine'],
colchicine:['Colchicin','colchicine'],
cni:['Thuốc ức chế calcineurin (ciclosporin, tacrolimus)','cyclosporine|tacrolimus'],
levothyrox:['Levothyroxin','levothyroxine|thyroid hormone'],
bisphos:['Bisphosphonat','bisphosphonate|alendronate'],
alpha1:['Thuốc chẹn alpha-1','alpha-blocker|alpha adrenergic antagonist|alpha-adrenergic blocking'],
retinoid:['Isotretinoin','isotretinoin|retinoid'],
tamox:['Tamoxifen','tamoxifen'],
oc:['Thuốc tránh thai nội tiết phối hợp','oral contraceptive|hormonal contraceptive|estrogen'],
miso:['Misoprostol','misoprostol'],
cai:['Thuốc ức chế carbonic anhydrase đường uống','carbonic anhydrase inhibitor|acetazolamide'],
pga:['Prostaglandin nhỏ mắt','prostaglandin analog'],
a2eye:['Brimonidin','brimonidine|alpha-2'],
caieye:['Ức chế carbonic anhydrase nhỏ mắt','carbonic anhydrase inhibitor'],
miotic:['Thuốc co đồng tử','pilocarpine|miotic'],
cyclo:['Thuốc liệt điều tiết (atropin, cyclopentolat)','cycloplegic|atropine'],
mydr:['Thuốc giãn đồng tử','mydriatic'],
mydrp:['Phenylephrin nhỏ mắt','phenylephrine'],
corteye:['Corticoid nhỏ mắt','corticosteroid|steroid'],
fqeye:['Fluoroquinolon nhỏ mắt',''],
agyeye:['Aminoglycosid nhỏ mắt',''],
chloramph:['Cloramphenicol','chloramphenicol'],
nsaideye:['NSAID nhỏ mắt','NSAID|nonsteroidal'],
anesteye:['Thuốc tê nhỏ mắt','anesthetic'],
para:['Paracetamol','acetaminophen|paracetamol']
},
/* Tương tác thuốc – thuốc: [vế A, vế B, mức độ, hậu quả, cơ chế, xử trí] */
dd: [
['@nitrate','@pde5',4,'Tụt huyết áp nặng, ngất, có thể gây nhồi máu cơ tim.','Cộng hợp tác dụng giãn mạch (cùng làm tăng cGMP).','Chống chỉ định phối hợp. Sildenafil cách nitrat ít nhất 24 giờ, tadalafil ít nhất 48 giờ.'],
['@maoi','@serot',4,'Hội chứng serotonin (sốt cao, co giật, rối loạn ý thức), có thể tử vong.','Ức chế phân hủy serotonin cộng với thuốc làm tăng serotonin.','Chống chỉ định. Ngưng IMAO ít nhất 14 ngày trước khi dùng thuốc kia (fluoxetin: ngưng ít nhất 5 tuần trước khi dùng IMAO).'],
['@maoi','@sympath',4,'Cơn tăng huyết áp kịch phát.','IMAO làm tăng tích lũy noradrenalin.','Chống chỉ định phối hợp.'],
['@maoi','pethidine',4,'Hội chứng serotonin / ức chế hô hấp nặng, đã có tử vong.','Tương tác dược lực học.','Chống chỉ định.'],
['linezolid','@ssri',3,'Nguy cơ hội chứng serotonin.','Linezolid ức chế MAO yếu, có hồi phục.','Tránh phối hợp. Nếu bắt buộc, theo dõi sát triệu chứng serotonin.'],
['linezolid','@snri',3,'Nguy cơ hội chứng serotonin.','Linezolid ức chế MAO yếu.','Tránh phối hợp. Nếu bắt buộc, theo dõi sát.'],
['linezolid','@tca',3,'Nguy cơ hội chứng serotonin.','Linezolid ức chế MAO yếu.','Tránh phối hợp.'],
['tramadol','@ssri',3,'Hội chứng serotonin và hạ ngưỡng co giật. Fluoxetin/paroxetin còn làm giảm tác dụng giảm đau của tramadol.','Cộng hợp serotonin; ức chế CYP2D6 làm giảm tạo chất chuyển hóa có hoạt tính.','Tránh. Nếu cần giảm đau, chọn thuốc khác; nếu bắt buộc dùng, theo dõi kích động, run, sốt, co giật.'],
['@serot','@serot',2,'Tăng nguy cơ hội chứng serotonin (kích động, run, vã mồ hôi, sốt, tăng phản xạ).','Cộng hợp tác dụng tăng serotonin.','Dùng liều thấp nhất có hiệu quả, theo dõi triệu chứng, nhất là khi bắt đầu hoặc tăng liều.'],
['@st3a4i','@st3a4',4,'Tiêu cơ vân, suy thận cấp.','Ức chế CYP3A4 làm nồng độ simvastatin/lovastatin tăng nhiều lần.','Chống chỉ định. Tạm ngưng statin trong đợt kháng sinh/kháng nấm, hoặc chuyển sang rosuvastatin/pravastatin.'],
['gemfibrozil','@st3a4',4,'Tiêu cơ vân.','Gemfibrozil ức chế chuyển hóa (glucuronid hóa, OATP) của statin.','Chống chỉ định với simvastatin. Nếu cần fibrat, dùng fenofibrat.'],
['ciclosporin','@st3a4',4,'Tiêu cơ vân.','Ciclosporin ức chế CYP3A4 và OATP1B1.','Chống chỉ định với simvastatin/lovastatin.'],
['gemfibrozil','@statin',3,'Tăng nguy cơ bệnh cơ, tiêu cơ vân.','Tăng nồng độ statin.','Tránh phối hợp. Ưu tiên fenofibrat, theo dõi đau cơ, CK.'],
['@mod3a4','@st3a4',3,'Tăng nguy cơ bệnh cơ, tiêu cơ vân.','Ức chế CYP3A4 mức vừa.','Giới hạn liều simvastatin: tối đa 10 mg/ngày với verapamil/diltiazem, 20 mg/ngày với amiodaron (theo nhãn FDA); hoặc đổi statin.'],
['@st3a4i','atorvastatin',2,'Tăng nồng độ atorvastatin, tăng nguy cơ bệnh cơ.','Ức chế CYP3A4.','Với clarithromycin/itraconazol, dùng atorvastatin không quá 20 mg/ngày; theo dõi đau cơ.'],
['@anticoag','@nsaid',3,'Tăng nguy cơ xuất huyết (tiêu hóa, nội sọ).','NSAID ức chế tiểu cầu và gây tổn thương niêm mạc dạ dày.','Tránh phối hợp. Giảm đau ưu tiên paracetamol; nếu bắt buộc, dùng ngắn ngày kèm PPI, theo dõi dấu hiệu chảy máu.'],
['@anticoag','aspirin',3,'Tăng nguy cơ xuất huyết.','Cộng hợp tác dụng chống đông và chống kết tập tiểu cầu.','Chỉ phối hợp khi có chỉ định tim mạch rõ ràng; thêm PPI, theo dõi chảy máu.'],
['@anticoag','@antiplt',3,'Tăng nguy cơ xuất huyết.','Cộng hợp chống đông và chống kết tập tiểu cầu.','Chỉ phối hợp theo chỉ định tim mạch, thời gian ngắn nhất có thể; thêm PPI.'],
['@vka','@macrolide',3,'Tăng INR, nguy cơ chảy máu.','Ức chế chuyển hóa warfarin, thay đổi hệ vi khuẩn ruột.','Kiểm tra INR sau 3–5 ngày; điều chỉnh liều kháng vitamin K.'],
['@vka','@fq',3,'Tăng INR, nguy cơ chảy máu.','Ức chế chuyển hóa, giảm vi khuẩn ruột tổng hợp vitamin K.','Theo dõi INR trong và sau đợt kháng sinh.'],
['@vka','cotrim',3,'Tăng mạnh INR, chảy máu.','Sulfamethoxazol ức chế CYP2C9, đẩy warfarin khỏi protein huyết tương.','Tránh nếu có thể; nếu dùng, giảm liều kháng vitamin K và kiểm tra INR sau 3 ngày.'],
['@vka','@metro',3,'Tăng mạnh INR, chảy máu.','Ức chế CYP2C9.','Tránh hoặc giảm liều kháng vitamin K, theo dõi INR sát.'],
['@vka','@azole',3,'Tăng INR, chảy máu.','Ức chế CYP2C9/3A4.','Theo dõi INR sát; fluconazol tương tác mạnh.'],
['@vka','amiodarone',3,'Tăng INR, kéo dài nhiều tuần sau khi ngưng amiodaron.','Ức chế CYP2C9/1A2/3A4.','Giảm liều warfarin khoảng 30–50%, kiểm tra INR hằng tuần trong giai đoạn đầu.'],
['@vka','@inducer',3,'Giảm tác dụng chống đông, nguy cơ huyết khối; tăng INR khi ngưng thuốc cảm ứng.','Cảm ứng enzym chuyển hóa warfarin.','Theo dõi INR khi bắt đầu và khi ngưng; có thể phải tăng liều đáng kể.'],
['@vka','tamoxifen',3,'Tăng mạnh INR, chảy máu.','Ức chế chuyển hóa warfarin.','Tránh phối hợp; nếu bắt buộc, theo dõi INR rất sát.'],
['@vka','allopurinol',2,'Có thể tăng INR.','Ức chế chuyển hóa.','Theo dõi INR.'],
['@vka','paracetamol',1,'Dùng đều trên 2 g/ngày trong nhiều ngày có thể làm tăng INR.','Chưa rõ hoàn toàn (ảnh hưởng chu trình vitamin K).','Liều thông thường, ngắn ngày vẫn là lựa chọn giảm đau an toàn hơn NSAID; theo dõi INR nếu dùng kéo dài.'],
['@doac','@st3a4i',3,'Tăng nồng độ thuốc chống đông, chảy máu.','Ức chế CYP3A4 và P-gp.','Tránh phối hợp (ketoconazol, itraconazol).'],
['@doac','@inducer',3,'Giảm mạnh nồng độ thuốc chống đông, nguy cơ đột quỵ/huyết khối.','Cảm ứng CYP3A4 và P-gp.','Tránh phối hợp.'],
['dabigatran','amiodarone',2,'Tăng nồng độ dabigatran.','Ức chế P-gp.','Theo dõi chảy máu; cân nhắc giảm liều theo chức năng thận.'],
['dabigatran','verapamil',2,'Tăng nồng độ dabigatran.','Ức chế P-gp.','Uống dabigatran trước verapamil 2 giờ; cân nhắc giảm liều.'],
['clopidogrel','@c19',2,'Giảm tác dụng chống kết tập tiểu cầu của clopidogrel.','Omeprazol/esomeprazol ức chế CYP2C19, giảm hoạt hóa clopidogrel.','Thay bằng pantoprazol hoặc rabeprazol.'],
['ticagrelor','@st3a4i',4,'Tăng mạnh nồng độ ticagrelor, chảy máu.','Ức chế CYP3A4.','Chống chỉ định phối hợp với chất ức chế mạnh CYP3A4.'],
['ticagrelor','@inducer',3,'Giảm hiệu quả ticagrelor.','Cảm ứng CYP3A4.','Tránh phối hợp.'],
['aspirin','ibuprofen',2,'Ibuprofen làm mất tác dụng bảo vệ tim mạch của aspirin liều thấp; tăng loét, chảy máu tiêu hóa.','Ibuprofen tranh chấp vị trí gắn trên COX-1 của tiểu cầu.','Uống aspirin trước ibuprofen ít nhất 30 phút, hoặc ibuprofen sau ít nhất 8 giờ; tránh dùng ibuprofen thường xuyên.'],
['aspirin','@nsaid',2,'Tăng nguy cơ loét và xuất huyết tiêu hóa.','Cộng hợp tổn thương niêm mạc.','Tránh dùng kéo dài; thêm PPI nếu bắt buộc.'],
['@nsaid','@acei',2,'Giảm tác dụng hạ áp; tăng nguy cơ suy thận cấp, tăng kali (nhất là người cao tuổi, mất nước).','NSAID ức chế prostaglandin giãn mạch thận.','Tránh dùng kéo dài; kiểm tra creatinin, kali; uống đủ nước.'],
['@nsaid','@arb',2,'Giảm tác dụng hạ áp; tăng nguy cơ suy thận cấp, tăng kali.','NSAID ức chế prostaglandin giãn mạch thận.','Tránh dùng kéo dài; kiểm tra creatinin, kali.'],
['@nsaid','@ksparing',2,'Tăng kali máu, suy thận.','Giảm lọc cầu thận và giảm bài tiết kali.','Kiểm tra kali, creatinin.'],
['@nsaid','@loop',1,'Giảm tác dụng lợi tiểu, hạ áp.','Ức chế prostaglandin thận.','Theo dõi cân nặng, phù, huyết áp.'],
['@nsaid','@thiazide',1,'Giảm tác dụng lợi tiểu, hạ áp.','Ức chế prostaglandin thận.','Theo dõi huyết áp.'],
['@nsaid','methotrexate',3,'Tăng độc tính methotrexat (ức chế tủy, độc thận), nhất là liều cao.','Giảm thải methotrexat qua thận.','Tránh với methotrexat liều cao; với liều thấp (viêm khớp), theo dõi công thức máu, creatinin.'],
['@nsaid','lithium',3,'Tăng nồng độ lithi, ngộ độc lithi.','Giảm thải lithi qua thận.','Tránh; nếu bắt buộc, giảm liều lithi, định lượng lithi máu.'],
['@nsaid','@ssri',2,'Tăng nguy cơ xuất huyết tiêu hóa.','SSRI làm giảm serotonin trong tiểu cầu.','Cân nhắc thêm PPI, nhất là người cao tuổi.'],
['@nsaid','@cortico',2,'Tăng nguy cơ loét, xuất huyết tiêu hóa.','Cộng hợp tổn thương niêm mạc dạ dày.','Thêm PPI; dùng ngắn ngày.'],
['@nsaid','@cni',2,'Tăng độc tính thận.','Co mạch thận.','Theo dõi creatinin.'],
['@nsaid','@aminog',2,'Tăng độc tính thận.','Giảm lọc cầu thận, giảm thải aminoglycosid.','Theo dõi creatinin, nồng độ thuốc.'],
['@ssri','@anticoag',2,'Tăng nguy cơ chảy máu.','SSRI làm giảm kết tập tiểu cầu.','Theo dõi dấu hiệu chảy máu; theo dõi INR với warfarin.'],
['@ssri','@antiplt',2,'Tăng nguy cơ chảy máu.','SSRI làm giảm kết tập tiểu cầu.','Theo dõi dấu hiệu chảy máu.'],
['@acei','@ksparing',3,'Tăng kali máu.','Cùng làm giảm bài tiết kali.','Kiểm tra kali, creatinin sau khoảng 1 tuần; spironolacton thường không quá 25 mg/ngày trong suy tim.'],
['@arb','@ksparing',3,'Tăng kali máu.','Cùng làm giảm bài tiết kali.','Kiểm tra kali, creatinin.'],
['@acei','kcl',3,'Tăng kali máu.','Giảm bài tiết kali cộng thêm nguồn kali.','Chỉ bù kali khi có hạ kali máu, theo dõi kali máu.'],
['@arb','kcl',3,'Tăng kali máu.','Giảm bài tiết kali cộng thêm nguồn kali.','Chỉ bù kali khi có hạ kali máu, theo dõi kali máu.'],
['@ksparing','kcl',4,'Tăng kali máu nặng, loạn nhịp.','Cùng làm tăng kali.','Tránh phối hợp, trừ khi hạ kali máu đã được xác định và theo dõi kali chặt.'],
['cotrim','@acei',2,'Tăng kali máu.','Trimethoprim giảm bài tiết kali ở ống thận (tác dụng giống amilorid).','Theo dõi kali, nhất là người cao tuổi, suy thận.'],
['cotrim','@arb',2,'Tăng kali máu.','Trimethoprim giảm bài tiết kali.','Theo dõi kali.'],
['cotrim','@ksparing',3,'Tăng kali máu.','Trimethoprim giảm bài tiết kali.','Tránh hoặc theo dõi kali sát.'],
['@acei','@arb',3,'Tăng kali máu, suy thận, tụt huyết áp; không cải thiện kết cục.','Phong bế kép hệ renin–angiotensin.','Không khuyến cáo phối hợp.'],
['@bb','@ccbn',3,'Chậm nhịp, block nhĩ thất, suy tim.','Cộng hợp ức chế nút xoang, nút nhĩ thất và sức co bóp cơ tim.','Tránh, đặc biệt verapamil tiêm tĩnh mạch; nếu cần, theo dõi mạch, điện tim.'],
['@bbeye','@ccbn',2,'Chậm nhịp, hạ huyết áp (thuốc nhỏ mắt hấp thu toàn thân).','Cộng hợp tác dụng trên tim.','Theo dõi mạch; ấn góc trong mắt 1–2 phút sau khi nhỏ.'],
['@bbeye','@bb',2,'Cộng hợp chẹn beta: chậm nhịp, hạ áp; giảm thêm hiệu quả hạ nhãn áp.','Hấp thu toàn thân của thuốc nhỏ mắt.','Theo dõi mạch, huyết áp; ấn góc trong sau khi nhỏ; cân nhắc nhóm hạ nhãn áp khác.'],
['@bbeye','digoxin',1,'Có thể làm chậm nhịp thêm.','Cộng hợp ức chế dẫn truyền.','Theo dõi mạch.'],
['@bb','digoxin',2,'Chậm nhịp tim.','Cộng hợp ức chế nút nhĩ thất.','Theo dõi mạch, điện tim.'],
['@ccbn','digoxin',3,'Tăng nồng độ digoxin (verapamil tăng khoảng 50–75%), chậm nhịp.','Ức chế P-gp, giảm thải digoxin.','Giảm liều digoxin, định lượng digoxin máu, theo dõi mạch.'],
['amiodarone','digoxin',3,'Tăng gấp đôi nồng độ digoxin.','Ức chế P-gp.','Giảm liều digoxin 30–50%, định lượng nồng độ.'],
['clarithromycin','digoxin',3,'Ngộ độc digoxin.','Ức chế P-gp.','Theo dõi nồng độ digoxin hoặc chọn kháng sinh khác.'],
['digoxin','@loop',2,'Hạ kali, magie máu làm tăng độc tính digoxin.','Mất kali qua thận.','Theo dõi kali máu, bù kali khi cần.'],
['digoxin','@thiazide',2,'Hạ kali máu làm tăng độc tính digoxin.','Mất kali qua thận.','Theo dõi kali máu.'],
['amiodarone','@bb',2,'Chậm nhịp, block nhĩ thất.','Cộng hợp ức chế dẫn truyền.','Theo dõi mạch, điện tim.'],
['amiodarone','@ccbn',3,'Chậm nhịp nặng, block nhĩ thất.','Cộng hợp ức chế dẫn truyền.','Tránh hoặc theo dõi điện tim sát.'],
['@qt','@qt',3,'Kéo dài khoảng QT, xoắn đỉnh, đột tử.','Cộng hợp tác dụng trên kênh kali tim.','Tránh phối hợp; nếu cần, làm điện tim, điều chỉnh kali, magie máu.'],
['@st3a4i','colchicine',4,'Ngộ độc colchicin có thể tử vong.','Ức chế CYP3A4 và P-gp.','Chống chỉ định ở người suy gan hoặc suy thận; người khác phải giảm liều hoặc tạm ngưng colchicin.'],
['ciclosporin','colchicine',3,'Ngộ độc colchicin, bệnh cơ.','Ức chế P-gp.','Giảm liều colchicin, theo dõi.'],
['@ccbn','colchicine',2,'Tăng nồng độ colchicin.','Ức chế CYP3A4/P-gp mức vừa.','Giảm liều colchicin.'],
['@st3a4i','ergotamine',4,'Ngộ độc nấm cựa gà: co mạch, thiếu máu chi, hoại tử.','Ức chế CYP3A4.','Chống chỉ định.'],
['@st3a4i','midazolam',3,'An thần kéo dài, ức chế hô hấp.','Ức chế CYP3A4.','Tránh với midazolam đường uống; dùng tiêm phải giảm liều và theo dõi.'],
['@st3a4i','alprazolam',4,'An thần sâu, kéo dài.','Ức chế CYP3A4.','Chống chỉ định với ketoconazol, itraconazol.'],
['@mod3a4','midazolam',2,'Tăng và kéo dài tác dụng an thần.','Ức chế CYP3A4.','Giảm liều, theo dõi.'],
['@st3a4i','@pde5',2,'Tăng nồng độ, tụt huyết áp.','Ức chế CYP3A4.','Giảm liều sildenafil/tadalafil.'],
['@st3a4i','fentanyl',3,'Ức chế hô hấp.','Ức chế CYP3A4.','Theo dõi sát, giảm liều.'],
['@st3a4i','@ccbd',2,'Hạ huyết áp, phù.','Ức chế CYP3A4.','Theo dõi huyết áp, phù.'],
['@st3a4i','@cni',3,'Tăng nồng độ ciclosporin/tacrolimus, độc thận.','Ức chế CYP3A4.','Định lượng nồng độ thuốc, điều chỉnh liều.'],
['@st3a4i','quetiapine',3,'Tăng mạnh nồng độ quetiapin.','Ức chế CYP3A4.','Giảm liều quetiapin còn khoảng 1/6.'],
['@st3a4i','domperidone',4,'Tăng nồng độ domperidon, kéo dài QT.','Ức chế CYP3A4.','Chống chỉ định.'],
['@st3a4i','carbamazepine',3,'Ngộ độc carbamazepin (chóng mặt, mất điều hòa).','Ức chế CYP3A4.','Theo dõi nồng độ carbamazepin hoặc chọn kháng sinh khác.'],
['@inducer','@oc',3,'Giảm hiệu quả tránh thai.','Cảm ứng chuyển hóa estrogen/progestin.','Dùng biện pháp tránh thai khác trong và 4 tuần sau khi ngưng thuốc cảm ứng.'],
['@inducer','@cni',3,'Giảm nồng độ ciclosporin/tacrolimus, nguy cơ thải ghép.','Cảm ứng CYP3A4.','Định lượng nồng độ, tăng liều.'],
['@inducer','@azole',3,'Giảm mạnh nồng độ thuốc kháng nấm, thất bại điều trị.','Cảm ứng CYP3A4.','Tránh phối hợp.'],
['@inducer','@cortico',2,'Giảm tác dụng corticoid.','Cảm ứng chuyển hóa.','Có thể phải tăng liều corticoid.'],
['@inducer','theophylline',2,'Giảm nồng độ theophylin.','Cảm ứng CYP1A2/3A4.','Theo dõi đáp ứng, nồng độ.'],
['@inducer','levothyroxine',1,'Giảm tác dụng levothyroxin.','Tăng chuyển hóa hormon giáp.','Kiểm tra TSH.'],
['carbamazepine','valproate',2,'Giảm nồng độ valproat; tăng chất chuyển hóa độc của carbamazepin.','Tương tác chuyển hóa hai chiều.','Theo dõi nồng độ, đáp ứng lâm sàng.'],
['isoniazid','rifampicin',2,'Tăng nguy cơ độc gan.','Rifampicin cảm ứng tạo chất chuyển hóa độc của isoniazid.','Theo dõi men gan định kỳ.'],
['@tetra','@polyval',2,'Giảm mạnh hấp thu kháng sinh.','Tạo phức chelat không hấp thu.','Uống kháng sinh trước 2 giờ hoặc sau 4 giờ so với chế phẩm chứa Al, Mg, Ca, Fe, Zn.'],
['@fq','@polyval',2,'Giảm mạnh hấp thu kháng sinh.','Tạo phức chelat.','Uống kháng sinh trước 2 giờ hoặc sau 6 giờ so với chế phẩm chứa cation đa hóa trị.'],
['levothyroxine','@polyval',2,'Giảm hấp thu levothyroxin.','Gắn kết trong ruột.','Uống levothyroxin cách các thuốc này ít nhất 4 giờ.'],
['alendronate','@polyval',2,'Giảm hấp thu alendronat.','Tạo phức.','Uống alendronat lúc đói, trước các thuốc khác ít nhất 30 phút.'],
['iron','@ppi',1,'Giảm hấp thu sắt.','Giảm acid dạ dày.','Theo dõi đáp ứng điều trị thiếu máu.'],
['levothyroxine','@ppi',1,'Có thể giảm hấp thu levothyroxin.','Giảm acid dạ dày.','Kiểm tra TSH khi bắt đầu dùng PPI kéo dài.'],
['@fq','@cortico',2,'Tăng nguy cơ viêm, đứt gân (nhất là người trên 60 tuổi).','Cộng hợp tác dụng có hại trên gân.','Tránh nếu có thể; ngưng fluoroquinolon khi đau gân.'],
['ciprofloxacin','theophylline',3,'Tăng nồng độ theophylin: co giật, loạn nhịp.','Ức chế CYP1A2.','Giảm liều theophylin, theo dõi nồng độ, hoặc chọn kháng sinh khác.'],
['@macrolide','theophylline',2,'Tăng nồng độ theophylin.','Ức chế chuyển hóa (erythromycin, clarithromycin).','Theo dõi nồng độ theophylin.'],
['@fq','@su',2,'Rối loạn đường huyết (hạ hoặc tăng), có thể nặng.','Tác dụng trên kênh K-ATP tế bào beta.','Theo dõi đường huyết.'],
['@fq','insulin',2,'Rối loạn đường huyết.','Tác dụng trên tế bào beta tụy.','Theo dõi đường huyết.'],
['@fq','@nsaid',1,'Tăng nguy cơ co giật.','Cộng hợp kích thích thần kinh trung ương.','Thận trọng ở người có tiền sử co giật.'],
['methotrexate','cotrim',4,'Ức chế tủy nặng (giảm 3 dòng), có thể tử vong.','Cùng ức chế dihydrofolat reductase và giảm thải methotrexat.','Tránh phối hợp.'],
['methotrexate','@penicillin',2,'Tăng độc tính methotrexat.','Giảm thải qua ống thận.','Theo dõi công thức máu.'],
['methotrexate','@ppi',1,'Tăng nồng độ methotrexat liều cao.','Giảm thải qua thận.','Cân nhắc tạm ngưng PPI khi dùng methotrexat liều cao.'],
['allopurinol','azathioprine',4,'Ức chế tủy nặng.','Allopurinol ức chế xanthin oxidase, enzym chuyển hóa azathioprin.','Tránh; nếu bắt buộc, giảm liều azathioprin còn 1/4 và theo dõi công thức máu sát.'],
['allopurinol','@penicillin',1,'Tăng tần suất phát ban.','Chưa rõ.','Theo dõi da.'],
['@opioid','@benzo',4,'An thần sâu, ức chế hô hấp, hôn mê, tử vong (cảnh báo đóng khung của FDA).','Cộng hợp ức chế thần kinh trung ương.','Tránh phối hợp; nếu bắt buộc, dùng liều thấp nhất, thời gian ngắn nhất, theo dõi nhịp thở, SpO₂.'],
['@cns_dep','@cns_dep',2,'Tăng an thần, buồn ngủ, té ngã, ức chế hô hấp.','Cộng hợp ức chế thần kinh trung ương.','Dùng liều thấp, tránh lái xe; thận trọng ở người cao tuổi.'],
['tramadol','bupropion',3,'Co giật.','Cùng hạ ngưỡng co giật.','Tránh phối hợp.'],
['tramadol','carbamazepine',2,'Giảm tác dụng giảm đau của tramadol; tăng nguy cơ co giật.','Cảm ứng chuyển hóa.','Tránh phối hợp.'],
['@su','fluconazole',2,'Hạ đường huyết.','Ức chế CYP2C9.','Theo dõi đường huyết.'],
['@su','cotrim',2,'Hạ đường huyết.','Ức chế CYP2C9.','Theo dõi đường huyết.'],
['@su','@bb',1,'Che dấu triệu chứng hạ đường huyết (run, tim nhanh).','Chẹn beta.','Hướng dẫn người bệnh nhận biết hạ đường huyết qua vã mồ hôi.'],
['insulin','@bb',1,'Che dấu triệu chứng hạ đường huyết.','Chẹn beta.','Theo dõi đường huyết.'],
['@cortico','@su',2,'Tăng đường huyết.','Corticoid làm tăng tân tạo glucose và đề kháng insulin.','Theo dõi đường huyết, chỉnh liều thuốc hạ đường huyết.'],
['@cortico','insulin',2,'Tăng đường huyết.','Đối kháng tác dụng.','Theo dõi đường huyết, chỉnh liều insulin.'],
['@cortico','metformin',1,'Tăng đường huyết.','Đối kháng tác dụng.','Theo dõi đường huyết.'],
['@cortico','@loop',2,'Hạ kali máu.','Cộng hợp mất kali.','Theo dõi kali.'],
['@cortico','@thiazide',2,'Hạ kali máu.','Cộng hợp mất kali.','Theo dõi kali.'],
['pioglitazone','insulin',2,'Phù, tăng nguy cơ suy tim.','Giữ muối nước.','Theo dõi phù, cân nặng, dấu hiệu suy tim.'],
['@alpha1','@pde5',2,'Hạ huyết áp tư thế.','Cộng hợp giãn mạch.','Ổn định liều chẹn alpha trước, bắt đầu thuốc ức chế PDE5 liều thấp.'],
['ceftriaxone','calcium_iv',4,'Kết tủa ceftriaxon–canxi ở phổi, thận (đã có tử vong ở trẻ sơ sinh).','Tạo muối canxi–ceftriaxon không tan.','Trẻ sơ sinh ≤28 ngày: chống chỉ định. Người lớn: không pha chung, không truyền cùng dây; tráng dây kỹ giữa hai lần truyền.'],
['lithium','@acei',3,'Tăng nồng độ lithi, ngộ độc.','Giảm thải lithi.','Định lượng lithi máu, giảm liều.'],
['lithium','@arb',3,'Tăng nồng độ lithi, ngộ độc.','Giảm thải lithi.','Định lượng lithi máu, giảm liều.'],
['lithium','@thiazide',3,'Tăng nồng độ lithi 25–40%, ngộ độc.','Tăng tái hấp thu lithi ở ống thận.','Tránh hoặc giảm liều lithi, định lượng nồng độ.'],
['lithium','@loop',2,'Có thể tăng nồng độ lithi.','Mất natri, tăng tái hấp thu lithi.','Theo dõi nồng độ lithi.'],
['valproate','@carbapenem',4,'Giảm mạnh nồng độ acid valproic, nguy cơ co giật.','Carbapenem ức chế thủy phân valproat glucuronid.','Tránh phối hợp; chọn kháng sinh khác hoặc thuốc chống động kinh khác.'],
['valproate','topiramate',2,'Tăng amoniac máu, bệnh não.','Chưa rõ.','Theo dõi tri giác, amoniac máu.'],
['carbamazepine','@macrolide',3,'Ngộ độc carbamazepin.','Ức chế CYP3A4.','Tránh (erythromycin, clarithromycin) hoặc theo dõi nồng độ.'],
['phenytoin','fluconazole',2,'Tăng nồng độ phenytoin.','Ức chế CYP2C9.','Theo dõi nồng độ phenytoin.'],
['@bbns','salbutamol',2,'Đối kháng tác dụng giãn phế quản; có thể gây co thắt phế quản.','Chẹn thụ thể beta-2.','Tránh chẹn beta không chọn lọc ở người cần thuốc giãn phế quản.'],
['@antichol','@antichol',2,'Cộng hợp kháng cholinergic: bí tiểu, táo bón, khô miệng, lú lẫn (nhất là người cao tuổi).','Cộng hợp tác dụng.','Hạn chế số thuốc kháng cholinergic, nhất là ở người cao tuổi.'],
['metoclopramide','@antipsy',3,'Hội chứng ngoại tháp, hội chứng an thần kinh ác tính.','Cộng hợp đối kháng dopamin.','Tránh phối hợp.'],
['ondansetron','@serot',1,'Hiếm: hội chứng serotonin.','Tác dụng trên hệ serotonin.','Theo dõi triệu chứng.'],
['tamoxifen','@d6i',3,'Giảm hiệu quả tamoxifen.','Ức chế CYP2D6, giảm tạo endoxifen có hoạt tính.','Chọn thuốc chống trầm cảm khác (sertralin liều thấp, escitalopram, venlafaxin).'],
['@aminog','@loop',3,'Tăng độc tính trên tai (điếc) và thận.','Cộng hợp độc tính.','Tránh furosemid liều cao; theo dõi chức năng thận, thính lực.'],
['sumatriptan','ergotamine',4,'Co thắt mạch kéo dài.','Cộng hợp co mạch.','Không dùng hai thuốc trong vòng 24 giờ.'],
['sumatriptan','@ssri',2,'Hội chứng serotonin.','Cộng hợp serotonin.','Theo dõi triệu chứng.'],
['quetiapine','@inducer',2,'Giảm nồng độ quetiapin.','Cảm ứng CYP3A4.','Có thể phải tăng liều.'],
/* --- nhãn khoa --- */
['brimonidine','@maoi',4,'Cơn tăng huyết áp.','Brimonidin là chất chủ vận alpha-2; IMAO ảnh hưởng chuyển hóa amin.','Chống chỉ định.'],
['brimonidine','@tca',1,'Có thể giảm tác dụng hạ nhãn áp của brimonidin.','Ảnh hưởng chuyển hóa amin.','Theo dõi nhãn áp.'],
['brimonidine','@cns_dep',1,'Tăng buồn ngủ, mệt.','Cộng hợp ức chế thần kinh trung ương.','Dặn người bệnh thận trọng khi lái xe.'],
['phenylephrine_e','@maoi',4,'Cơn tăng huyết áp.','Cường giao cảm cộng với ức chế MAO.','Chống chỉ định (kể cả trong 21 ngày sau khi ngưng IMAO).'],
['phenylephrine_e','@bb',2,'Tăng huyết áp, chậm nhịp phản xạ (chủ yếu với nồng độ 10%).','Chẹn beta làm lộ rõ tác dụng co mạch alpha.','Dùng nồng độ 2,5%; theo dõi huyết áp.'],
['phenylephrine_e','@tca',2,'Tăng đáp ứng tăng huyết áp.','Thuốc 3 vòng ức chế tái hấp thu noradrenalin.','Dùng nồng độ thấp, theo dõi huyết áp.'],
['naphazoline','@maoi',3,'Tăng huyết áp.','Cường giao cảm.','Tránh phối hợp.'],
['acetazolamide','aspirin',3,'Nhiễm toan chuyển hóa nặng, ngộ độc salicylat (aspirin liều cao).','Acetazolamid gây nhiễm toan, tăng xâm nhập salicylat vào thần kinh trung ương.','Tránh phối hợp với aspirin liều cao.'],
['acetazolamide','topiramate',2,'Sỏi thận, nhiễm toan chuyển hóa.','Cùng ức chế carbonic anhydrase.','Tránh phối hợp; uống nhiều nước.'],
['acetazolamide','@loop',2,'Hạ kali máu.','Cộng hợp mất kali.','Theo dõi kali.'],
['acetazolamide','@thiazide',2,'Hạ kali máu.','Cộng hợp mất kali.','Theo dõi kali.'],
['acetazolamide','@cortico',2,'Hạ kali máu.','Cộng hợp mất kali.','Theo dõi kali.'],
['acetazolamide','metformin',2,'Tăng nguy cơ nhiễm toan lactic.','Cùng gây nhiễm toan.','Theo dõi; tránh ở người suy thận.'],
['@caieye','acetazolamide',2,'Trùng cơ chế, tăng tác dụng phụ toàn thân, không tăng thêm hiệu quả.','Cùng ức chế carbonic anhydrase.','Không phối hợp thuốc ức chế CA nhỏ mắt với acetazolamid đường uống.'],
['@corteye','@nsaideye',1,'Chậm lành biểu mô, nguy cơ tan giác mạc khi dùng kéo dài.','Cộng hợp ức chế lành vết thương.','Theo dõi biểu mô giác mạc khi tái khám.'],
['@nsaideye','@anticoag',1,'Có thể tăng chảy máu mô mắt khi phẫu thuật.','Ức chế kết tập tiểu cầu tại chỗ.','Thận trọng ở người có rối loạn đông máu.'],
['pilocarpine','@cyclo',2,'Đối kháng tác dụng (co đồng tử và giãn đồng tử).','Tác dụng ngược chiều trên thụ thể muscarinic.','Tránh dùng đồng thời trừ khi có chỉ định chuyên khoa.'],
['pilocarpine','@mydr',2,'Đối kháng tác dụng.','Tác dụng ngược chiều.','Tránh dùng đồng thời.']
],
/* Trùng nhóm: [nhóm, mức độ, nội dung] */
dup: [
['nsaid',3,'Dùng từ 2 NSAID trở lên: không tăng hiệu quả, tăng mạnh nguy cơ loét, xuất huyết tiêu hóa, suy thận.'],
['anticoag',3,'Phối hợp 2 thuốc chống đông: nguy cơ chảy máu nặng. Chỉ chấp nhận trong giai đoạn chuyển đổi (bắc cầu) theo phác đồ.'],
['acei',2,'Trùng nhóm ức chế men chuyển.'],
['arb',2,'Trùng nhóm chẹn thụ thể angiotensin.'],
['bb',2,'Trùng nhóm chẹn beta toàn thân.'],
['bbeye',2,'Dùng 2 thuốc chẹn beta nhỏ mắt: không tăng hiệu quả, tăng tác dụng phụ toàn thân.'],
['pga',2,'Dùng 2 thuốc prostaglandin nhỏ mắt: có thể làm tăng nhãn áp nghịch thường, không tăng hiệu quả.'],
['caieye',2,'Trùng nhóm ức chế carbonic anhydrase nhỏ mắt.'],
['corteye',1,'Trùng nhóm corticoid nhỏ mắt.'],
['fqeye',1,'Trùng nhóm fluoroquinolon nhỏ mắt.'],
['ppi',1,'Trùng nhóm ức chế bơm proton.'],
['benzo',2,'Trùng nhóm benzodiazepin: tăng an thần, té ngã.'],
['ssri',3,'Dùng 2 SSRI: tăng nguy cơ hội chứng serotonin.'],
['statin',2,'Trùng nhóm statin.'],
['su',2,'Trùng nhóm sulfonylure: tăng nguy cơ hạ đường huyết.'],
['cortico',1,'Trùng nhóm corticoid toàn thân.'],
['ah1',2,'Trùng nhóm kháng histamin H1 thế hệ 1: tăng an thần, kháng cholinergic.'],
['macrolide',2,'Trùng nhóm macrolid.'],
['fq',2,'Trùng nhóm fluoroquinolon toàn thân.'],
['antipsy',2,'Trùng nhóm thuốc chống loạn thần.']
],
/* Thực phẩm, chất: [id, tên, bí danh, từ khóa tiếng Anh] */
foods: [
['buoi','Bưởi, nước bưởi chùm','buoi,nuoc buoi,buoi chum,grapefruit,pomelo','grapefruit'],
['ruou','Rượu, bia (cồn)','ruou,bia,ruou bia,alcohol,ruou vang,uong ruou,uong bia','alcohol|ethanol'],
['sua_ca','Sữa, chế phẩm sữa, thực phẩm giàu canxi','sua,sua bo,pho mai,phomai,sua chua,yaourt,thuc pham giau canxi','milk|dairy'],
['vitk','Rau xanh giàu vitamin K','rau xanh,rau cai,cai bo xoi,bong cai xanh,sup lo xanh,rau ma,mong toi,rau den,vitamin k,vit k','vitamin K'],
['tyramin','Thực phẩm lên men, ủ lâu (giàu tyramin)','nuoc mam,mam tom,mam nem,tuong ot,tuong ban,nuoc tuong,pho mai u,dua muoi,dua chua,xuc xich,lap xuong,ruou vang do,tyramin,thuc pham len men','tyramine'],
['cafe','Cà phê, trà đặc, nước tăng lực (caffein)','ca phe,cafe,caffein,caffeine,nuoc tang luc,coca','caffeine'],
['tra','Trà (chè)','uong tra,tra xanh,tra den,nuoc che,che xanh,tra dac','tea'],
['kali_food','Thực phẩm giàu kali, muối ăn kiêng chứa kali','chuoi,nuoc dua,muoi kali,muoi an kieng,khoai lang,nuoc cam,qua cam','potassium-containing|salt substitute'],
['camthao','Cam thảo','cam thao,licorice','licorice'],
['thuocla','Thuốc lá (hút thuốc)','thuoc la,hut thuoc,thuoc lao,smoking','smoking|tobacco|cigarette'],
['stjohn','Cỏ ban (St John\'s wort)','st john,st john s wort,hypericum','St\\. John|St John'],
['thaoduoc','Thảo dược ảnh hưởng đông máu (bạch quả, tỏi, gừng, nghệ, đương quy, nhân sâm)','bach qua,ginkgo,cu toi,toi song,gung,cu nghe,tinh bot nghe,duong quy,nhan sam,hong sam','ginkgo|garlic|ginseng|herbal'],
['dau_nanh','Đậu nành, sữa đậu nành','dau nanh,sua dau nanh,dau phu,soy','soy'],
['bua_an','Thức ăn (uống thuốc lúc no)','bua an,an no,thuc an,luc no,sau an','with food|food']
],
/* Thuốc – thực phẩm: [thực phẩm, vế thuốc, mức độ, hậu quả, cơ chế, xử trí] */
df: [
['buoi','@st3a4',3,'Tăng nồng độ statin nhiều lần, nguy cơ tiêu cơ vân.','Furanocoumarin trong bưởi ức chế CYP3A4 ở ruột (kéo dài khoảng 24 giờ). Cả bưởi chùm và bưởi ta đều có thể chứa chất này.','Tránh ăn bưởi, uống nước bưởi trong thời gian dùng thuốc.'],
['buoi','atorvastatin',2,'Tăng nồng độ atorvastatin (khi uống lượng lớn).','Ức chế CYP3A4 ở ruột.','Tránh uống nhiều nước bưởi (trên 1 lít/ngày).'],
['buoi','felodipine',3,'Tụt huyết áp, nhịp nhanh, phù.','Tăng nồng độ thuốc qua ức chế CYP3A4 ở ruột.','Tránh bưởi.'],
['buoi','nifedipine',2,'Tăng tác dụng hạ áp.','Ức chế CYP3A4.','Tránh dùng cùng nước bưởi.'],
['buoi','amlodipine',1,'Tăng nhẹ nồng độ amlodipin.','Ức chế CYP3A4.','Thường không đáng kể; tránh dùng lượng lớn.'],
['buoi','@cni',3,'Tăng nồng độ ciclosporin/tacrolimus, độc thận.','Ức chế CYP3A4/P-gp ở ruột.','Tránh bưởi.'],
['buoi','midazolam',2,'Tăng an thần.','Ức chế CYP3A4.','Tránh dùng cùng nhau.'],
['buoi','alprazolam',1,'Có thể tăng an thần.','Ức chế CYP3A4.','Tránh lượng lớn.'],
['buoi','carbamazepine',2,'Tăng nồng độ carbamazepin.','Ức chế CYP3A4.','Tránh bưởi.'],
['buoi','amiodarone',2,'Tăng nồng độ amiodaron.','Ức chế CYP3A4.','Tránh nước bưởi.'],
['buoi','colchicine',2,'Tăng nồng độ colchicin.','Ức chế CYP3A4/P-gp.','Tránh nước bưởi.'],
['buoi','@pde5',1,'Tăng nồng độ, tăng tác dụng phụ.','Ức chế CYP3A4.','Tránh lượng lớn.'],
['ruou','@metro',4,'Phản ứng giống disulfiram: đỏ bừng, nôn, tim nhanh, tụt áp.','Ức chế aldehyd dehydrogenase.','Không uống rượu, bia trong khi dùng thuốc và ít nhất 72 giờ sau khi ngưng.'],
['ruou','@cns_dep',3,'Tăng ức chế thần kinh, ức chế hô hấp; có thể tử vong với opioid, benzodiazepin.','Cộng hợp ức chế thần kinh trung ương.','Không uống rượu, bia.'],
['ruou','paracetamol',2,'Tăng nguy cơ độc gan (người uống rượu thường xuyên).','Cảm ứng CYP2E1, cạn glutathion.','Không quá 2 g paracetamol/ngày ở người uống rượu thường xuyên.'],
['ruou','@su',2,'Hạ đường huyết, có thể kéo dài (nhất là khi uống lúc đói).','Rượu ức chế tân tạo glucose.','Hạn chế rượu, không uống lúc đói.'],
['ruou','insulin',2,'Hạ đường huyết.','Rượu ức chế tân tạo glucose.','Hạn chế rượu, không uống lúc đói.'],
['ruou','metformin',2,'Tăng nguy cơ nhiễm toan lactic.','Rượu làm tăng lactat.','Tránh uống nhiều rượu.'],
['ruou','@nsaid',2,'Tăng nguy cơ xuất huyết tiêu hóa.','Cộng hợp tổn thương niêm mạc.','Hạn chế rượu.'],
['ruou','aspirin',2,'Tăng nguy cơ xuất huyết tiêu hóa.','Cộng hợp tổn thương niêm mạc.','Hạn chế rượu.'],
['ruou','@vka',2,'Uống nhiều hoặc thất thường làm dao động INR.','Ảnh hưởng chuyển hóa ở gan.','Không uống quá mức, giữ thói quen ổn định.'],
['ruou','@nitrate',1,'Hạ huyết áp tư thế.','Cộng hợp giãn mạch.','Thận trọng.'],
['ruou','@alpha1',1,'Hạ huyết áp tư thế.','Cộng hợp giãn mạch.','Thận trọng.'],
['ruou','isoniazid',2,'Tăng độc gan.','Cộng hợp độc gan.','Tránh rượu.'],
['sua_ca','@tetra',2,'Giảm hấp thu kháng sinh.','Canxi tạo phức chelat.','Uống thuốc cách sữa ít nhất 2 giờ.'],
['sua_ca','@fq',2,'Giảm hấp thu kháng sinh.','Canxi tạo phức chelat.','Không uống thuốc cùng sữa; cách ít nhất 2 giờ.'],
['sua_ca','@bisphos',2,'Giảm hấp thu.','Tạo phức.','Uống alendronat với nước lọc lúc đói.'],
['sua_ca','iron',1,'Giảm hấp thu sắt.','Canxi cạnh tranh hấp thu.','Uống sắt cách sữa 2 giờ.'],
['sua_ca','levothyroxine',1,'Giảm hấp thu levothyroxin.','Gắn kết.','Uống levothyroxin lúc đói, cách sữa 4 giờ.'],
['vitk','@vka',2,'Thay đổi đột ngột lượng rau xanh làm dao động INR.','Vitamin K đối kháng tác dụng của thuốc.','Không cần kiêng; ăn đều đặn, giữ lượng ổn định hằng ngày.'],
['tyramin','@maoi',4,'Cơn tăng huyết áp kịch phát.','IMAO không phân hủy được tyramin trong thức ăn.','Kiêng thực phẩm lên men, ủ lâu: phô mai ủ, mắm, tương, dưa muối chua lâu, xúc xích lên men, rượu vang đỏ, bia tươi.'],
['tyramin','linezolid',2,'Tăng huyết áp.','Ức chế MAO yếu.','Tránh lượng lớn thực phẩm giàu tyramin.'],
['cafe','theophylline',2,'Tăng tác dụng phụ (hồi hộp, mất ngủ, run).','Cùng nhóm xanthin, cạnh tranh chuyển hóa CYP1A2.','Hạn chế cà phê, trà đặc.'],
['cafe','ciprofloxacin',1,'Tăng tác dụng của caffein.','Ức chế CYP1A2.','Hạn chế cà phê.'],
['tra','iron',1,'Giảm hấp thu sắt.','Tanin tạo phức với sắt.','Uống trà cách thuốc sắt 1–2 giờ.'],
['kali_food','@ksparing',2,'Tăng kali máu (nhất là khi dùng muối ăn kiêng chứa kali).','Thêm nguồn kali.','Không dùng muối ăn kiêng chứa kali; ăn lượng vừa phải.'],
['kali_food','@acei',1,'Tăng kali máu ở người suy thận.','Thêm nguồn kali.','Tránh muối ăn kiêng chứa kali.'],
['kali_food','@arb',1,'Tăng kali máu ở người suy thận.','Thêm nguồn kali.','Tránh muối ăn kiêng chứa kali.'],
['camthao','digoxin',2,'Hạ kali máu làm tăng độc tính digoxin.','Glycyrrhizin gây mất kali.','Tránh dùng cam thảo thường xuyên.'],
['camthao','@loop',2,'Hạ kali máu.','Glycyrrhizin gây mất kali.','Tránh dùng thường xuyên.'],
['camthao','@thiazide',2,'Hạ kali máu.','Glycyrrhizin gây mất kali.','Tránh dùng thường xuyên.'],
['thuocla','theophylline',2,'Hút thuốc làm giảm nồng độ theophylin; khi bỏ thuốc nồng độ tăng, có thể gây ngộ độc.','Hydrocarbon thơm cảm ứng CYP1A2.','Điều chỉnh liều khi người bệnh bắt đầu hoặc bỏ hút thuốc.'],
['thuocla','olanzapine',2,'Giảm nồng độ olanzapin; tăng khi bỏ thuốc.','Cảm ứng CYP1A2.','Theo dõi khi thay đổi thói quen hút thuốc.'],
['thuocla','@oc',3,'Tăng nguy cơ biến cố huyết khối, tim mạch.','Cộng hợp tác dụng.','Chống chỉ định thuốc tránh thai phối hợp ở phụ nữ trên 35 tuổi hút thuốc.'],
['stjohn','@oc',3,'Giảm hiệu quả tránh thai.','Cảm ứng CYP3A4.','Tránh.'],
['stjohn','@vka',3,'Giảm tác dụng chống đông.','Cảm ứng enzym.','Tránh.'],
['stjohn','@cni',3,'Giảm nồng độ, nguy cơ thải ghép.','Cảm ứng CYP3A4/P-gp.','Tránh.'],
['stjohn','@ssri',3,'Hội chứng serotonin.','Cộng hợp serotonin.','Tránh.'],
['stjohn','@doac',2,'Giảm hiệu quả chống đông.','Cảm ứng CYP3A4/P-gp.','Tránh.'],
['stjohn','digoxin',2,'Giảm nồng độ digoxin.','Cảm ứng P-gp.','Tránh.'],
['thaoduoc','@anticoag',2,'Tăng nguy cơ chảy máu (bạch quả, tỏi, gừng, nghệ, đương quy liều cao) hoặc dao động INR (nhân sâm).','Ảnh hưởng tiểu cầu, đông máu.','Hỏi kỹ việc dùng thảo dược; tránh dùng liều cao.'],
['thaoduoc','@antiplt',2,'Tăng nguy cơ chảy máu.','Ảnh hưởng tiểu cầu.','Tránh dùng liều cao.'],
['dau_nanh','levothyroxine',1,'Giảm hấp thu levothyroxin.','Gắn kết trong ruột.','Uống thuốc cách xa.'],
['bua_an','levothyroxine',1,'Giảm hấp thu khi uống lúc no.','Thức ăn cản trở hấp thu.','Uống lúc đói, trước ăn sáng 30–60 phút.'],
['bua_an','alendronate',2,'Giảm mạnh hấp thu.','Thức ăn cản trở hấp thu.','Uống lúc đói với một cốc nước lọc đầy, ngồi hoặc đứng thẳng ít nhất 30 phút.'],
['bua_an','rifampicin',1,'Giảm hấp thu.','Thức ăn cản trở hấp thu.','Uống lúc đói (1 giờ trước hoặc 2 giờ sau ăn).'],
['bua_an','@nsaid',1,'Uống lúc đói tăng kích ứng dạ dày.','—','Nên uống NSAID sau ăn.']
],
/* Bệnh nền: [id, tên, mã ICD (tiền tố, cách nhau dấu phẩy), bí danh, từ khóa tiếng Anh] */
conds: [
['hen','Hen phế quản','J45,J46','hen,suyen,hen suyen,asthma','asthma|bronchospasm'],
['copd','COPD (bệnh phổi tắc nghẽn mạn tính)','J44,J43','copd,phoi tac nghen,khi phe thung','COPD|chronic obstructive|bronchospasm'],
['nhipcham','Nhịp chậm / block nhĩ thất / suy nút xoang','I44,I45.0,I45.1,I45.2,I45.3,I49.5,R00.1','nhip cham,block nhi that,suy nut xoang','bradycardia|heart block|sick sinus|AV block'],
['suytim','Suy tim','I50,I11.0,I13.0,I13.2','suy tim','heart failure'],
['tha','Tăng huyết áp','I10,I11,I12,I13,I15','tang huyet ap,cao huyet ap,tha','hypertension'],
['mvh','Bệnh mạch vành / nhồi máu cơ tim','I20,I21,I22,I24,I25','mach vanh,nhoi mau co tim,dau that nguc','coronary|myocardial infarction|angina'],
['dtd','Đái tháo đường','E10,E11,E12,E13,E14','dai thao duong,tieu duong,dtd','diabetes|hyperglycemia|hypoglycemia'],
['suythan','Suy thận / bệnh thận mạn','N17,N18,N19','suy than,benh than man,than man','renal impairment|kidney|creatinine clearance'],
['gan','Bệnh gan (viêm gan, xơ gan)','K70,K71,K72,K73,K74,K75,K76,B15,B16,B17,B18,B19','benh gan,xo gan,viem gan,suy gan,men gan','hepatic|liver'],
['loet','Loét dạ dày – tá tràng / xuất huyết tiêu hóa','K25,K26,K27,K28,K92.0,K92.1,K92.2','loet da day,xuat huyet tieu hoa,loet ta trang','peptic ulcer|gastrointestinal bleeding'],
['glcgd','Glôcôm góc đóng / góc tiền phòng hẹp','H40.2','goc dong,goc hep,glocom goc dong,glaucoma goc dong','angle-closure|narrow angle'],
['glc','Glôcôm / tăng nhãn áp','H40,H42','glocom,glaucoma,tang nhan ap,cuom nuoc','glaucoma|intraocular pressure'],
['herpesmat','Viêm giác mạc do herpes','B00.5','herpes mat,herpes giac mac,viem giac mac herpes','herpes simplex|herpetic'],
['loetgm','Loét / viêm giác mạc nhiễm trùng, nấm giác mạc','H16.0,B36','loet giac mac,viem giac mac,nam giac mac','corneal ulcer|keratitis|fungal'],
['bph','Phì đại tuyến tiền liệt / bí tiểu','N40,R33','phi dai tuyen tien liet,u xo tien liet,bi tieu','urinary retention|prostatic hypertrophy'],
['nhuocco','Nhược cơ','G70.0','nhuoc co,myasthenia','myasthenia gravis'],
['dongkinh','Động kinh / tiền sử co giật','G40,G41','dong kinh,co giat','seizure|epilepsy'],
['gout','Gút','M10','gut,gout','gout|hyperuricemia'],
['g6pd','Thiếu men G6PD','D55.0','g6pd,thieu men g6pd','G6PD|hemolytic'],
['qtdai','Hội chứng QT kéo dài','I45.8,R94.3','qt dai,qt keo dai','QT prolongation|long QT'],
['hak','Hạ kali máu','E87.6','ha kali','hypokalemia'],
['tangk','Tăng kali máu','E87.5','tang kali','hyperkalemia'],
['parkinson','Parkinson','G20,G21','parkinson','Parkinson'],
['thai','Có thai','O,Z33,Z34,Z35,Z36','co thai,mang thai,thai ky,phu nu co thai,ba bau','pregnan'],
['bu','Đang cho con bú','Z39.1','cho con bu,cho bu,dang cho bu','lactation|breastfeeding|nursing']
],
/* Thuốc – bệnh: [bệnh, vế thuốc, mức độ, hậu quả, xử trí] */
dz: [
['hen','timolol_e',4,'Timolol nhỏ mắt hấp thu toàn thân qua niêm mạc mũi, có thể gây cơn hen nặng (đã có báo cáo tử vong).','Chống chỉ định. Thay bằng prostaglandin, brimonidin hoặc thuốc ức chế CA nhỏ mắt.'],
['hen','@bbns',4,'Co thắt phế quản, cơn hen nặng.','Chống chỉ định chẹn beta không chọn lọc.'],
['hen','betaxolol_e',2,'Chẹn beta-1 chọn lọc nhưng vẫn có thể gây co thắt phế quản.','Thận trọng; ưu tiên nhóm thuốc hạ nhãn áp khác.'],
['hen','@bb',2,'Chẹn beta-1 chọn lọc liều thấp có thể dùng thận trọng; vẫn có nguy cơ co thắt.','Bắt đầu liều thấp, theo dõi triệu chứng hô hấp.'],
['hen','aspirin',2,'Có thể khởi phát cơn hen ở người hen nhạy cảm aspirin.','Hỏi tiền sử hen khi dùng aspirin/NSAID.'],
['hen','@nsaid',2,'Có thể khởi phát cơn hen ở người hen nhạy cảm aspirin.','Hỏi tiền sử; thận trọng.'],
['hen','pilocarpine',1,'Hiếm: co thắt phế quản.','Theo dõi.'],
['copd','timolol_e',3,'Co thắt phế quản.','Tránh; chọn thuốc hạ nhãn áp khác.'],
['copd','@bbns',3,'Co thắt phế quản.','Tránh; dùng chẹn beta-1 chọn lọc nếu có chỉ định tim mạch.'],
['copd','betaxolol_e',1,'Có thể gây co thắt phế quản.','Thận trọng.'],
['nhipcham','@bb',3,'Làm nặng nhịp chậm, block.','Tránh hoặc theo dõi điện tim.'],
['nhipcham','@ccbn',3,'Làm nặng nhịp chậm, block.','Tránh.'],
['nhipcham','digoxin',3,'Làm nặng nhịp chậm, block.','Thận trọng, theo dõi điện tim.'],
['nhipcham','amiodarone',3,'Chậm nhịp nặng.','Thận trọng, theo dõi điện tim.'],
['nhipcham','timolol_e',3,'Thuốc nhỏ mắt vẫn có thể gây chậm nhịp, block nhĩ thất.','Tránh; chọn thuốc hạ nhãn áp khác.'],
['nhipcham','betaxolol_e',2,'Có thể làm chậm nhịp.','Thận trọng, theo dõi mạch.'],
['suytim','@nsaid',3,'Giữ muối nước, đợt suy tim mất bù.','Tránh NSAID.'],
['suytim','@ccbn',3,'Giảm sức co bóp cơ tim (suy tim phân suất tống máu giảm).','Tránh.'],
['suytim','pioglitazone',4,'Giữ nước, làm nặng suy tim.','Chống chỉ định ở suy tim độ III–IV.'],
['suytim','itraconazole',3,'Có thể làm nặng suy tim (tác dụng inotrop âm).','Tránh nếu không bắt buộc.'],
['suytim','@cortico',2,'Giữ muối nước.','Theo dõi cân nặng, phù.'],
['suytim','timolol_e',2,'Hấp thu toàn thân có thể làm nặng suy tim.','Theo dõi.'],
['tha','@nsaid',2,'Tăng huyết áp, giảm hiệu quả thuốc hạ áp.','Dùng ngắn ngày, theo dõi huyết áp.'],
['tha','pseudoephedrine',2,'Tăng huyết áp.','Tránh thuốc cảm có pseudoephedrin.'],
['tha','phenylephrine_e',2,'Phenylephrin 10% nhỏ mắt có thể gây tăng huyết áp.','Dùng nồng độ 2,5%, không nhỏ lặp lại nhiều lần.'],
['tha','naphazoline',1,'Có thể tăng huyết áp khi dùng nhiều.','Hạn chế dùng.'],
['tha','@cortico',1,'Tăng huyết áp (giữ muối nước).','Theo dõi huyết áp.'],
['mvh','phenylephrine_e',2,'Phenylephrin 10% có thể gây biến cố tim mạch.','Dùng nồng độ 2,5%.'],
['mvh','sumatriptan',4,'Co thắt mạch vành.','Chống chỉ định.'],
['mvh','ergotamine',4,'Co mạch vành.','Chống chỉ định.'],
['mvh','@nsaid',2,'Tăng nguy cơ biến cố tim mạch (nhất là thuốc ức chế chọn lọc COX-2, diclofenac).','Tránh dùng kéo dài.'],
['dtd','@cortico',2,'Tăng đường huyết.','Theo dõi đường huyết, chỉnh thuốc.'],
['dtd','@fq',2,'Rối loạn đường huyết.','Theo dõi đường huyết.'],
['dtd','@thiazide',1,'Có thể tăng đường huyết.','Theo dõi.'],
['dtd','olanzapine',2,'Tăng đường huyết, tăng cân.','Theo dõi đường huyết.'],
['dtd','@nsaideye',1,'Nguy cơ tổn thương giác mạc khi dùng NSAID nhỏ mắt kéo dài sau mổ ở người đái tháo đường.','Theo dõi biểu mô giác mạc.'],
['suythan','@nsaid',3,'Làm nặng suy thận.','Tránh NSAID.'],
['suythan','metformin',3,'Nguy cơ nhiễm toan lactic.','eGFR dưới 30: chống chỉ định; 30–45: giảm liều, không khởi trị mới.'],
['suythan','@aminog',3,'Tích lũy thuốc, độc thận và tai.','Chỉnh liều theo độ thanh thải creatinin, theo dõi nồng độ.'],
['suythan','@ksparing',3,'Tăng kali máu.','Tránh hoặc theo dõi kali sát.'],
['suythan','kcl',3,'Tăng kali máu.','Theo dõi kali máu.'],
['suythan','tetracycline',2,'Làm nặng tăng urê máu.','Dùng doxycyclin thay thế.'],
['suythan','nitrofurantoin',3,'Kém hiệu quả, tăng độc tính (viêm thần kinh).','Tránh khi eGFR dưới 45.'],
['suythan','acetazolamide',3,'Nhiễm toan, tích lũy thuốc.','Tránh khi suy thận nặng.'],
['suythan','@caieye',2,'Dorzolamid/brinzolamid thải qua thận.','Chống chỉ định khi độ thanh thải creatinin dưới 30 ml/phút.'],
['suythan','lithium',3,'Ngộ độc lithi.','Tránh hoặc giảm liều, định lượng nồng độ.'],
['suythan','gabapentin',2,'Tích lũy thuốc, an thần.','Chỉnh liều theo chức năng thận.'],
['suythan','pregabalin',2,'Tích lũy thuốc, an thần.','Chỉnh liều theo chức năng thận.'],
['suythan','dabigatran',3,'Tích lũy thuốc, chảy máu.','Chỉnh liều hoặc tránh theo độ thanh thải creatinin.'],
['suythan','@doac',2,'Tăng nồng độ thuốc chống đông.','Chỉnh liều theo chức năng thận.'],
['suythan','digoxin',2,'Tích lũy digoxin.','Giảm liều, định lượng nồng độ.'],
['suythan','allopurinol',2,'Tích lũy, tăng phản ứng quá mẫn.','Giảm liều theo chức năng thận.'],
['suythan','colchicine',3,'Ngộ độc colchicin.','Giảm liều, tránh phối hợp với thuốc ức chế CYP3A4.'],
['suythan','methotrexate',4,'Tích lũy methotrexat, độc tính nặng.','Chống chỉ định khi suy thận nặng.'],
['suythan','glibenclamide',3,'Hạ đường huyết kéo dài.','Chọn gliclazid hoặc insulin.'],
['suythan','cotrim',2,'Tích lũy thuốc, tăng kali.','Chỉnh liều.'],
['gan','paracetamol',2,'Tăng nguy cơ độc gan.','Không quá 2 g/ngày.'],
['gan','@statin',2,'Chống chỉ định khi bệnh gan tiến triển.','Kiểm tra men gan.'],
['gan','methotrexate',3,'Độc gan.','Tránh.'],
['gan','valproate',3,'Độc gan.','Tránh ở người bệnh gan.'],
['gan','ketoconazole',3,'Độc gan.','Tránh dùng đường uống.'],
['gan','isoniazid',2,'Tăng độc gan.','Theo dõi men gan.'],
['gan','@benzo',2,'Có thể khởi phát bệnh não gan.','Giảm liều, ưu tiên lorazepam.'],
['gan','@opioid',2,'Tích lũy thuốc, bệnh não gan.','Giảm liều.'],
['gan','metformin',2,'Tăng nguy cơ nhiễm toan lactic (xơ gan nặng).','Tránh ở xơ gan mất bù.'],
['loet','@nsaid',3,'Làm nặng loét, xuất huyết tiêu hóa.','Tránh; nếu bắt buộc, kèm PPI.'],
['loet','aspirin',3,'Xuất huyết tiêu hóa.','Cân nhắc lợi ích; kèm PPI.'],
['loet','@anticoag',2,'Tăng nguy cơ xuất huyết tiêu hóa.','Theo dõi; kèm PPI.'],
['loet','@cortico',2,'Tăng nguy cơ loét khi phối hợp NSAID.','Kèm PPI nếu dùng kéo dài.'],
['loet','alendronate',2,'Kích ứng thực quản, dạ dày.','Thận trọng.'],
['glcgd','@cyclo',4,'Giãn đồng tử có thể khởi phát cơn glôcôm góc đóng cấp.','Chỉ giãn đồng tử khi góc đã được mở (laser mống mắt) hoặc theo chỉ định của bác sĩ mắt.'],
['glcgd','@mydr',3,'Giãn đồng tử có thể khởi phát cơn glôcôm góc đóng cấp.','Đánh giá góc tiền phòng trước khi giãn đồng tử.'],
['glcgd','phenylephrine_e',3,'Giãn đồng tử có thể khởi phát cơn glôcôm góc đóng.','Đánh giá góc trước.'],
['glcgd','@antichol',3,'Giãn đồng tử có thể khởi phát cơn glôcôm góc đóng cấp.','Tránh; nếu bắt buộc, khám mắt, cân nhắc laser mống mắt dự phòng.'],
['glcgd','@ah1',3,'Tác dụng kháng cholinergic gây giãn đồng tử.','Tránh kháng histamin thế hệ 1.'],
['glcgd','@tca',3,'Giãn đồng tử, nguy cơ glôcôm góc đóng cấp.','Tránh.'],
['glcgd','topiramate',3,'Gây glôcôm góc đóng cấp thứ phát.','Tránh.'],
['glcgd','naphazoline',2,'Có thể giãn đồng tử.','Tránh.'],
['glcgd','pseudoephedrine',2,'Giãn đồng tử.','Thận trọng.'],
['glcgd','@ssri',1,'Hiếm: glôcôm góc đóng.','Khám mắt khi có đau mắt, nhìn mờ.'],
['glcgd','@snri',1,'Hiếm: glôcôm góc đóng.','Khám mắt khi có đau mắt, nhìn mờ.'],
['glc','@corteye',3,'Corticoid nhỏ mắt kéo dài làm tăng nhãn áp.','Kiểm tra nhãn áp định kỳ; ưu tiên fluorometholon/loteprednol khi cần.'],
['glc','@cortico',2,'Corticoid toàn thân kéo dài làm tăng nhãn áp.','Kiểm tra nhãn áp nếu dùng trên vài tuần.'],
['herpesmat','@corteye',4,'Corticoid làm nặng viêm giác mạc herpes biểu mô (dạng cành cây).','Chống chỉ định trong viêm biểu mô hoạt động; chỉ dùng cho thể nhu mô dưới che phủ kháng virus, theo chỉ định chuyên khoa.'],
['loetgm','@corteye',3,'Làm nặng nhiễm trùng, đặc biệt nhiễm nấm.','Chỉ dùng khi đã kiểm soát nhiễm trùng, theo chỉ định chuyên khoa; không dùng khi nghi nấm.'],
['loetgm','tetracaine',3,'Thuốc tê nhỏ mắt dùng lặp lại gây chậm lành, loét giác mạc.','Không kê thuốc tê nhỏ mắt cho người bệnh tự dùng.'],
['bph','@antichol',3,'Bí tiểu cấp.','Tránh.'],
['bph','@ah1',2,'Bí tiểu.','Thận trọng.'],
['bph','@tca',2,'Bí tiểu.','Thận trọng.'],
['bph','@opioid',2,'Bí tiểu.','Theo dõi.'],
['bph','pseudoephedrine',2,'Bí tiểu.','Tránh.'],
['nhuocco','@fq',4,'Làm nặng nhược cơ, có thể suy hô hấp (cảnh báo đóng khung của FDA).','Tránh.'],
['nhuocco','@aminog',3,'Làm nặng yếu cơ.','Tránh.'],
['nhuocco','@macrolide',3,'Làm nặng nhược cơ.','Tránh.'],
['nhuocco','@bb',2,'Có thể làm nặng nhược cơ.','Thận trọng.'],
['nhuocco','timolol_e',2,'Đã có báo cáo làm nặng nhược cơ.','Thận trọng.'],
['dongkinh','tramadol',3,'Hạ ngưỡng co giật.','Tránh.'],
['dongkinh','bupropion',4,'Co giật.','Chống chỉ định.'],
['dongkinh','@fq',2,'Hạ ngưỡng co giật.','Thận trọng.'],
['dongkinh','pethidine',2,'Chất chuyển hóa norpethidin gây co giật.','Tránh.'],
['dongkinh','@carbapenem',2,'Hạ ngưỡng co giật (imipenem).','Thận trọng.'],
['gout','@thiazide',2,'Tăng acid uric, khởi phát cơn gút.','Cân nhắc thuốc hạ áp khác (losartan có lợi).'],
['gout','@loop',2,'Tăng acid uric.','Theo dõi.'],
['gout','aspirin',1,'Aspirin liều thấp làm giảm thải acid uric.','Không cần ngưng nếu có chỉ định tim mạch.'],
['g6pd','cotrim',3,'Tan máu.','Tránh.'],
['g6pd','nitrofurantoin',3,'Tan máu.','Tránh.'],
['g6pd','@hcq',2,'Có thể gây tan máu.','Thận trọng, theo dõi.'],
['g6pd','aspirin',1,'Liều cao có thể gây tan máu.','Dùng liều thấp.'],
['g6pd','chloramph_e',1,'Rất hiếm gặp tan máu.','Thận trọng.'],
['qtdai','@qt',4,'Xoắn đỉnh, đột tử.','Chống chỉ định thuốc kéo dài QT.'],
['hak','digoxin',3,'Tăng độc tính digoxin.','Bù kali, theo dõi.'],
['hak','@qt',3,'Tăng nguy cơ xoắn đỉnh.','Điều chỉnh kali trước.'],
['hak','@loop',2,'Làm nặng hạ kali.','Bù kali.'],
['hak','@thiazide',2,'Làm nặng hạ kali.','Bù kali.'],
['hak','@cortico',2,'Làm nặng hạ kali.','Bù kali.'],
['hak','acetazolamide',2,'Làm nặng hạ kali.','Bù kali.'],
['tangk','@ksparing',4,'Tăng kali nặng.','Chống chỉ định.'],
['tangk','kcl',4,'Tăng kali nặng.','Chống chỉ định.'],
['tangk','@acei',3,'Tăng kali.','Thận trọng, theo dõi kali.'],
['tangk','@arb',3,'Tăng kali.','Thận trọng, theo dõi kali.'],
['tangk','cotrim',2,'Tăng kali.','Theo dõi kali.'],
['parkinson','metoclopramide',4,'Làm nặng Parkinson (đối kháng dopamin).','Chống chỉ định; dùng domperidon nếu cần chống nôn.'],
['parkinson','haloperidol',3,'Làm nặng Parkinson.','Tránh.'],
['parkinson','sulpiride',3,'Làm nặng Parkinson.','Tránh.'],
['parkinson','chlorpromazine',3,'Làm nặng Parkinson.','Tránh.'],
['parkinson','olanzapine',2,'Có thể làm nặng triệu chứng.','Thận trọng.'],
/* --- có thai --- */
['thai','@acei',4,'Độc thai (suy thận thai, thiểu ối, dị tật), nhất là 3 tháng giữa và cuối.','Chống chỉ định; chuyển sang methyldopa, labetalol, nifedipin.'],
['thai','@arb',4,'Độc thai (suy thận thai, thiểu ối).','Chống chỉ định.'],
['thai','@statin',4,'Chống chỉ định trong thai kỳ.','Ngưng statin khi có thai.'],
['thai','@vka',4,'Dị tật thai (tuần 6–12), xuất huyết thai.','Chuyển sang heparin trọng lượng phân tử thấp.'],
['thai','@doac',3,'Chưa đủ dữ liệu an toàn, nguy cơ xuất huyết.','Tránh; dùng heparin trọng lượng phân tử thấp.'],
['thai','@tetra',4,'Nhuộm răng, ảnh hưởng phát triển xương thai (từ tuần 15–16).','Tránh; chọn kháng sinh khác.'],
['thai','isotretinoin',4,'Gây dị tật thai nặng.','Chống chỉ định tuyệt đối.'],
['thai','methotrexate',4,'Gây sẩy thai, dị tật.','Chống chỉ định.'],
['thai','valproate',4,'Dị tật ống thần kinh, giảm phát triển trí tuệ.','Tránh; tư vấn chuyên khoa.'],
['thai','misoprostol',4,'Gây co tử cung, sẩy thai.','Chống chỉ định (trừ chỉ định sản khoa).'],
['thai','tamoxifen',4,'Có thể gây hại thai.','Chống chỉ định.'],
['thai','@nsaid',3,'Từ tuần 20: thiểu ối, suy thận thai; 3 tháng cuối: đóng sớm ống động mạch.','Tránh từ tuần 20; chống chỉ định 3 tháng cuối. Dùng paracetamol.'],
['thai','@fq',3,'Ảnh hưởng sụn khớp (dữ liệu động vật).','Tránh trừ khi không có lựa chọn.'],
['thai','@aminog',3,'Độc tai thai nhi (điếc bẩm sinh).','Tránh trừ chỉ định bắt buộc.'],
['thai','lithium',3,'Dị tật tim thai (Ebstein).','Tư vấn chuyên khoa.'],
['thai','carbamazepine',3,'Dị tật ống thần kinh.','Tư vấn chuyên khoa, bổ sung acid folic.'],
['thai','phenytoin',3,'Hội chứng thai do hydantoin.','Tư vấn chuyên khoa.'],
['thai','topiramate',3,'Tăng nguy cơ sứt môi, hở hàm ếch.','Tư vấn chuyên khoa.'],
['thai','cotrim',2,'3 tháng đầu: kháng folat; gần sinh: vàng da nhân ở trẻ.','Tránh 3 tháng đầu và gần sinh.'],
['thai','fluconazole',2,'Liều cao kéo dài có thể gây dị tật.','Tránh liều cao; liều đơn 150 mg thận trọng.'],
['thai','@opioid',2,'Hội chứng cai ở trẻ sơ sinh, ức chế hô hấp khi sinh.','Dùng ngắn ngày, liều thấp nhất.'],
['thai','@benzo',2,'Hội chứng trẻ mềm nhũn, cai thuốc ở sơ sinh.','Tránh dùng kéo dài.'],
['thai','acetazolamide',2,'Thận trọng 3 tháng đầu.','Tránh nếu có thể.'],
['thai','metronidazole',1,'Thận trọng 3 tháng đầu.','Cân nhắc lợi ích.'],
['thai','timolol_e',1,'Có thể gây chậm nhịp ở thai, sơ sinh.','Ấn góc trong mắt để giảm hấp thu; báo bác sĩ sản khoa.'],
['thai','@pga',1,'Dữ liệu còn hạn chế (về lý thuyết có thể gây co tử cung).','Cân nhắc lợi ích; ấn góc trong.'],
['thai','brimonidine',1,'Dữ liệu hạn chế.','Ngưng trước sinh (nguy cơ cho trẻ sơ sinh).'],
/* --- cho con bú --- */
['bu','methotrexate',4,'Ức chế miễn dịch, độc cho trẻ.','Chống chỉ định cho con bú.'],
['bu','isotretinoin',4,'Bài tiết qua sữa.','Chống chỉ định.'],
['bu','lithium',3,'Ngộ độc lithi ở trẻ.','Tránh cho con bú hoặc theo dõi trẻ sát.'],
['bu','amiodarone',3,'Tích lũy iod, ảnh hưởng tuyến giáp trẻ.','Tránh cho con bú.'],
['bu','codeine',3,'Ức chế hô hấp trẻ bú mẹ (mẹ chuyển hóa CYP2D6 siêu nhanh).','Tránh; chọn thuốc giảm đau khác.'],
['bu','tramadol',3,'Ức chế hô hấp trẻ bú mẹ.','Tránh.'],
['bu','brimonidine',2,'Có thể gây ngưng thở, ức chế thần kinh ở trẻ nhỏ.','Tránh cho con bú hoặc chọn thuốc khác.'],
['bu','@tetra',2,'Dùng kéo dài có thể ảnh hưởng răng, xương trẻ.','Đợt ngắn có thể chấp nhận.'],
['bu','metronidazole',1,'Bài tiết qua sữa.','Liều đơn cao: ngưng cho bú 12–24 giờ.'],
['bu','@statin',3,'Có thể ảnh hưởng chuyển hóa lipid ở trẻ.','Tránh cho con bú.'],
['bu','@oc',2,'Giảm tiết sữa.','Ưu tiên thuốc tránh thai chỉ có progestin.'],
['bu','timolol_e',1,'Bài tiết qua sữa lượng nhỏ.','Ấn góc trong; theo dõi trẻ.']
],
/* Đối tượng đặc biệt theo tuổi/giới: [nhóm, vế thuốc, mức độ, hậu quả, xử trí].
   Nhóm: t2 (<2 tuổi), t6 (<6), t8 (<8), t12 (<12), t16 (<16), t18 (<18), g65 (≥65), nusd (nữ 12–50 tuổi) */
pp: [
['t2','brimonidine',4,'Ức chế thần kinh trung ương, ngưng thở, hạ huyết áp ở trẻ nhỏ.','Chống chỉ định dưới 2 tuổi.'],
['t2','promethazine',4,'Ức chế hô hấp gây tử vong.','Chống chỉ định dưới 2 tuổi.'],
['t6','naphazoline',3,'Ngộ độc: ức chế thần kinh, hạ thân nhiệt, chậm nhịp.','Tránh ở trẻ nhỏ.'],
['t6','@cyclo',2,'Nhiễm độc kháng cholinergic toàn thân (sốt, đỏ mặt, tim nhanh, kích động, ảo giác).','Dùng nồng độ thấp (cyclopentolat 0,5% cho trẻ dưới 1 tuổi), ấn góc trong mắt, theo dõi sau nhỏ.'],
['t6','phenylephrine_e',2,'Tăng huyết áp, nhịp nhanh ở trẻ nhỏ.','Dùng nồng độ 2,5%.'],
['t8','@tetra',3,'Nhuộm răng vĩnh viễn, ảnh hưởng phát triển xương.','Tránh dưới 8 tuổi; doxycyclin đợt ngắn (tối đa 21 ngày) được chấp nhận cho một số chỉ định nặng.'],
['t12','codeine',4,'Ức chế hô hấp, tử vong.','Chống chỉ định dưới 12 tuổi (FDA).'],
['t12','tramadol',4,'Ức chế hô hấp, tử vong.','Chống chỉ định dưới 12 tuổi (FDA).'],
['t16','aspirin',3,'Hội chứng Reye (khi có nhiễm virus như cúm, thủy đậu).','Tránh dưới 16 tuổi trừ chỉ định đặc biệt (như bệnh Kawasaki).'],
['t18','@fq',2,'Nguy cơ tổn thương sụn khớp.','Chỉ dùng khi không có lựa chọn thay thế.'],
['g65','@benzo',2,'Lú lẫn, té ngã, gãy xương (tiêu chí Beers).','Tránh; nếu cần, liều thấp, thời gian ngắn.'],
['g65','zolpidem',2,'Lú lẫn, té ngã.','Tránh dùng kéo dài.'],
['g65','@antichol',2,'Lú lẫn, bí tiểu, táo bón, té ngã.','Tránh nếu có thể.'],
['g65','@ah1',2,'Lú lẫn, bí tiểu (tiêu chí Beers).','Ưu tiên kháng histamin thế hệ 2.'],
['g65','glibenclamide',3,'Hạ đường huyết kéo dài.','Chọn gliclazid hoặc thuốc khác.'],
['g65','@nsaid',2,'Xuất huyết tiêu hóa, suy thận, suy tim.','Tránh dùng kéo dài; nếu cần, liều thấp kèm PPI.'],
['g65','@fq',2,'Đứt gân, rối loạn tâm thần, phình động mạch chủ.','Thận trọng.'],
['g65','@antipsy',2,'Tăng tử vong ở người sa sút trí tuệ.','Tránh nếu không bắt buộc.'],
['g65','amitriptyline',2,'Kháng cholinergic mạnh, hạ áp tư thế.','Tránh.'],
['g65','digoxin',1,'Liều trên 0,125 mg/ngày tăng độc tính.','Dùng liều thấp, theo dõi nồng độ.'],
['g65','phenylephrine_e',2,'Phenylephrin 10% có thể gây biến cố tim mạch.','Dùng nồng độ 2,5%.'],
['nusd','isotretinoin',3,'Gây dị tật thai nặng.','Bắt buộc thử thai và dùng biện pháp tránh thai hiệu quả trước, trong và 1 tháng sau điều trị.'],
['nusd','valproate',3,'Nguy cơ dị tật thai nếu có thai.','Chỉ dùng khi thuốc khác không hiệu quả, kèm tránh thai hiệu quả.'],
['nusd','methotrexate',2,'Gây dị tật thai.','Tránh thai trong và sau điều trị.']
],
/* Lưu ý khi dùng (tác dụng trên mắt / tác dụng toàn thân của thuốc nhỏ mắt): [vế thuốc, mức độ, nội dung, khuyến cáo] */
notes: [
['hcq',2,'Độc võng mạc (bệnh hoàng điểm "mắt bò"). Nguy cơ tăng khi liều trên 5 mg/kg/ngày, dùng trên 5 năm, suy thận.','Khám mắt nền trong năm đầu; sau 5 năm khám hằng năm (OCT, thị trường 10-2).'],
['chloroquine',2,'Độc võng mạc, lắng đọng giác mạc.','Khám mắt định kỳ.'],
['ethambutol',2,'Viêm thị thần kinh: giảm thị lực, rối loạn sắc giác đỏ–xanh lục.','Đo thị lực, test màu trước điều trị và hằng tháng; ngưng thuốc khi thị lực giảm.'],
['amiodarone',1,'Lắng đọng giác mạc dạng xoáy (gần như mọi người bệnh); hiếm gặp viêm thị thần kinh.','Khám mắt khi có giảm thị lực.'],
['@cortico',1,'Dùng kéo dài: đục thể thủy tinh dưới bao sau, tăng nhãn áp, bệnh hắc võng mạc trung tâm thanh dịch.','Khám mắt định kỳ nếu dùng trên 2–3 tháng.'],
['topiramate',3,'Hội chứng cận thị cấp và glôcôm góc đóng thứ phát, thường trong tháng đầu.','Ngưng thuốc ngay khi đau mắt, nhìn mờ đột ngột; khám chuyên khoa mắt cấp cứu.'],
['@alpha1',2,'Hội chứng mống mắt mềm trong mổ (IFIS) khi phẫu thuật đục thể thủy tinh; vẫn có thể xảy ra dù đã ngưng thuốc.','Hỏi tiền sử trước mổ phaco; báo phẫu thuật viên chuẩn bị móc mống mắt, thuốc giãn đồng tử nội nhãn.'],
['@pde5',1,'Rối loạn sắc giác (nhìn ám xanh); hiếm gặp thiếu máu thị thần kinh trước (NAION).','Ngưng thuốc nếu mất thị lực đột ngột.'],
['isotretinoin',1,'Khô mắt, viêm bờ mi, giảm thị lực ban đêm.','Dùng nước mắt nhân tạo; thận trọng với kính áp tròng.'],
['@bisphos',1,'Hiếm: viêm màng bồ đào, viêm củng mạc.','Khám mắt khi đỏ, đau mắt.'],
['digoxin',2,'Rối loạn thị giác màu (nhìn vàng, xanh), nhìn mờ: dấu hiệu ngộ độc digoxin.','Định lượng digoxin máu, kali máu.'],
['tamoxifen',1,'Bệnh võng mạc tinh thể, đục thể thủy tinh.','Khám mắt khi giảm thị lực.'],
['@antichol',1,'Giãn đồng tử, giảm điều tiết: nguy cơ glôcôm góc đóng ở người góc hẹp.','Hỏi tiền sử glôcôm góc đóng.'],
['timolol_e',2,'Hấp thu toàn thân: chậm nhịp, hạ áp, co thắt phế quản, che dấu hạ đường huyết.','Hỏi tiền sử hen, COPD, nhịp chậm; ấn góc trong mắt 1–2 phút và nhắm mắt sau khi nhỏ.'],
['betaxolol_e',1,'Hấp thu toàn thân (ít hơn timolol): chậm nhịp, co thắt phế quản.','Ấn góc trong mắt sau khi nhỏ.'],
['brimonidine',2,'Khô miệng, mệt, buồn ngủ; viêm kết mạc dị ứng dạng nang khi dùng lâu. Chống chỉ định cho trẻ dưới 2 tuổi và người dùng IMAO.','Dặn người bệnh tránh lái xe nếu buồn ngủ.'],
['@pga',1,'Sẫm màu mống mắt (vĩnh viễn), dài mi, sạm da mi, teo mỡ quanh hốc mắt; thận trọng khi viêm màng bồ đào, phù hoàng điểm sau mổ.','Báo trước cho người bệnh; nhỏ 1 lần/ngày buổi tối.'],
['@caieye',1,'Vị đắng, rát mắt. Là dẫn chất sulfonamid: thận trọng khi dị ứng sulfa; chống chỉ định khi độ thanh thải creatinin dưới 30 ml/phút.','Hỏi tiền sử dị ứng sulfa.'],
['pilocarpine',1,'Co đồng tử, nhìn tối, đau đầu vùng trán, co quắp điều tiết; hiếm gặp bong võng mạc ở người cận thị nặng.','Soi đáy mắt trước khi dùng ở người cận thị nặng.'],
['@cyclo',2,'Nhìn mờ, sợ ánh sáng kéo dài; nhiễm độc kháng cholinergic toàn thân ở trẻ nhỏ, người cao tuổi.','Ấn góc trong mắt; dặn không lái xe khi còn giãn đồng tử.'],
['tropicamide',1,'Nhìn mờ, chói 4–6 giờ.','Dặn không lái xe sau khi giãn đồng tử.'],
['phenylephrine_e',2,'Nồng độ 10%: tăng huyết áp, nhịp nhanh, biến cố tim mạch (nhất là người cao tuổi, bệnh tim).','Ưu tiên nồng độ 2,5%; không nhỏ lặp lại nhiều lần.'],
['@corteye',2,'Dùng quá 10 ngày: tăng nhãn áp, đục thể thủy tinh, chậm lành vết thương, bội nhiễm nấm, herpes.','Đo nhãn áp nếu dùng trên 2 tuần; giảm liều dần sau đợt dài.'],
['chloramph_e',1,'Rất hiếm gặp suy tủy (thiếu máu bất sản).','Tránh dùng kéo dài.'],
['@nsaideye',1,'Rát mắt; dùng kéo dài có thể gây tổn thương, tan giác mạc (nhất là người đái tháo đường, khô mắt, sau mổ phức tạp).','Theo dõi biểu mô giác mạc.'],
['tetracaine',2,'Chỉ dùng tại phòng khám: dùng lặp lại gây độc biểu mô, loét giác mạc.','Không kê cho người bệnh mang về.'],
['naphazoline',1,'Dùng kéo dài gây sung huyết dội ngược; có thể giãn đồng tử (thận trọng khi góc hẹp).','Chỉ dùng ngắn ngày.'],
['cyclosporin_e',1,'Rát khi nhỏ; cần 1–3 tháng mới đạt hiệu quả.','Hướng dẫn người bệnh kiên trì dùng.'],
['acetazolamide',2,'Tê bì đầu chi, mệt, hạ kali, nhiễm toan, sỏi thận. Là dẫn chất sulfonamid.','Kiểm tra điện giải; hỏi tiền sử dị ứng sulfa, sỏi thận.'],
['@fqeye',1,'Kháng sinh nhỏ mắt: không dùng kéo dài quá đợt điều trị (nguy cơ kháng thuốc, bội nhiễm nấm).','Dùng đủ liệu trình 5–7 ngày rồi ngưng.']
],
/* Câu hỏi thường gặp cho ô hỏi nhanh */
faq: [
['tuong tac nghiem trong la gi,muc do tuong tac,phan loai tuong tac,nghiem trong la gi','Các mức độ tương tác trong ứng dụng',
'⛔ <b>Chống chỉ định</b>: không được phối hợp; nguy cơ vượt xa lợi ích.<br>🔴 <b>Nghiêm trọng</b>: có thể đe dọa tính mạng hoặc gây tổn thương lâu dài; chỉ phối hợp khi thật cần, phải theo dõi chặt, chỉnh liều.<br>🟠 <b>Trung bình</b>: có thể làm nặng bệnh hoặc giảm hiệu quả; cần theo dõi, điều chỉnh liều hoặc giãn giờ uống.<br>🟡 <b>Nhẹ / lưu ý</b>: ít ý nghĩa lâm sàng, chủ yếu cần biết để tư vấn.'],
['an moc mat,an goc trong,an diem le,cach nho mat,nho mat dung cach','Ấn góc trong mắt (ấn điểm lệ) sau khi nhỏ thuốc',
'Sau khi nhỏ, nhắm mắt nhẹ và dùng ngón tay ấn vào góc trong mắt (cạnh sống mũi) trong 1–2 phút. Cách này giảm thuốc chảy xuống mũi họng, giảm hấp thu toàn thân (quan trọng với timolol, brimonidin, atropin, phenylephrin), đồng thời tăng thời gian thuốc lưu lại ở mắt. Nếu dùng nhiều loại thuốc nhỏ mắt, nhỏ cách nhau ít nhất 5 phút.']
]
};

/* Module tra cứu tương tác thuốc – thực phẩm – bệnh. Dùng chung cho ứng dụng Khoa Mắt và ứng dụng Điều dưỡng.
   Cách dùng: TTMod.mount(phanTu, {key, importLabel, importPatient, print}) */
(function(){
'use strict';
const D=window.TT_DATA;if(!D)return;
const LV={4:['⛔','Chống chỉ định','tt-l4'],3:['🔴','Nghiêm trọng','tt-l3'],2:['🟠','Trung bình','tt-l2'],1:['🟡','Nhẹ / lưu ý','tt-l1']};
const TYPE={dd:'Thuốc – thuốc',dup:'Trùng nhóm / hoạt chất',df:'Thuốc – thực phẩm, chất',dz:'Thuốc – bệnh nền',pp:'Đối tượng đặc biệt',nt:'Lưu ý khi dùng'};
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase().replace(/[^a-z0-9.%+\-\s]/g,' ').replace(/\s+/g,' ').trim();
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rxEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
/* ---------- Chuẩn bị dữ liệu ---------- */
const DR={},CLS={},BYCLS={};
D.drugs.forEach(d=>{const o={id:d[0],vi:d[1],en:d[2],cls:d[3].split(/\s+/).filter(Boolean),al:d[4]?d[4].split(','):[],eye:d[5]==='e'};DR[o.id]=o;CLS[o.id]=new Set(o.cls);o.cls.forEach(c=>(BYCLS[c]=BYCLS[c]||[]).push(o.id))});
const FD={};D.foods.forEach(f=>FD[f[0]]={id:f[0],vi:f[1],al:f[2].split(','),en:f[3]});
const CD={};D.conds.forEach(c=>CD[c[0]]={id:c[0],vi:c[1],icd:c[2].split(','),al:c[3].split(','),en:c[4]});
const clsName=c=>(D.cls[c]||[c])[0];
const clsEx=c=>(BYCLS[c]||[]).slice(0,5).map(i=>DR[i].vi.replace(/\s*\(.*\)/,'')).join(', ');
const specName=s=>s[0]==='@'?clsName(s.slice(1)):(DR[s]?DR[s].vi:s);
const specLong=s=>s[0]==='@'?clsName(s.slice(1))+' – vd: '+clsEx(s.slice(1)):(DR[s]?DR[s].vi:s);
const GEN={'@serot|@serot':'serotonin','@cns_dep|@cns_dep':'ức chế','@qt|@qt':'qt','@antichol|@antichol':'cholinergic'};
const match=(spec,id)=>spec[0]==='@'?CLS[id]&&CLS[id].has(spec.slice(1)):spec===id;
/* Từ khóa: gợi ý khi gõ (đầy đủ) và nhận diện câu hỏi tự do (loại từ dễ nhầm) */
const STOP=new Set(['sat','kem','tra','che','toi','gan','thai','tuong','cam','con','an','nghe','sam','co ban','nhau','sua chua','calci','canxi','ery','bia']);
const ENT=[];
const addEnt=(t,id,label,sub,keys)=>{const ks=[...new Set(keys.map(norm).filter(k=>k&&k.length>1))];ENT.push({t,id,label,sub,ks,mk:new Set(keys.slice(0,2).map(norm))})};
Object.values(DR).forEach(o=>{const base=norm(o.vi.replace(/\s*\(.*?\)/g,''));const ks=[o.vi,o.vi.replace(/\s*\(.*?\)/g,''),...o.al];if(!o.eye&&o.en)ks.push(o.en);if(o.eye)ks.push(base);addEnt(o.eye?'e':'d',o.id,o.vi,o.cls.filter(c=>D.cls[c]).slice(0,2).map(clsName).join(' · '),ks)});
D.combos.forEach((c,i)=>addEnt('c',i,c[0],'Biệt dược phối hợp',[c[0],c[0].replace(/\s*\(.*\)/,''),...c[2].split(',')]));
Object.values(FD).forEach(f=>addEnt('f',f.id,f.vi,'Thực phẩm / chất',[f.vi,...f.al]));
Object.values(CD).forEach(c=>addEnt('z',c.id,c.vi,'Bệnh nền · ICD '+c.icd.join(', '),[c.vi,...c.al]));
const ICON={d:'💊',e:'👁️',c:'🧪',f:'🍊',z:'🩺'};
function suggest(q,types){q=norm(q);if(!q)return[];const out=[];ENT.forEach(e=>{if(!types.includes(e.t))return;let sc=0;e.ks.forEach((k,ki)=>{const bo=e.mk.has(k)?12:0;if(k===q)sc=Math.max(sc,100+bo);else if(k.startsWith(q))sc=Math.max(sc,80+bo-k.length/10);else if((' '+k).includes(' '+q))sc=Math.max(sc,60);else if(q.length>2&&k.includes(q))sc=Math.max(sc,30)});if(sc)out.push([sc,e])});return out.sort((a,b)=>b[0]-a[0]).slice(0,14).map(x=>x[1])}
/* Nhận diện câu hỏi tự do */
const PKEYS=[];ENT.forEach(e=>e.ks.forEach(k=>{if(!STOP.has(k)&&k.length>=3)PKEYS.push([k,e])}));PKEYS.sort((a,b)=>b[0].length-a[0].length);
function parseText(txt){let t=' '+norm(txt)+' ';const found=[];PKEYS.forEach(([k,e])=>{const i=t.indexOf(' '+k+' ');if(i>=0){if(!found.some(f=>f.t===e.t&&f.id===e.id))found.push(e);t=t.slice(0,i)+' '+'#'.repeat(k.length)+' '+t.slice(i+k.length+2)}});
 /* mã ICD trong câu */const icd=(txt.toUpperCase().match(/\b[A-Z]\d{2}(?:\.\d{1,2})?\b/g)||[]);return{found,icd}}
/* ---------- Bộ tính toán ---------- */
function ageGroups(st){const g=new Set();const a=parseFloat(String(st.age).replace(',','.'));if(!isNaN(a)){if(a<2)g.add('t2');if(a<6)g.add('t6');if(a<8)g.add('t8');if(a<12)g.add('t12');if(a<16)g.add('t16');if(a<18)g.add('t18');if(a>=65)g.add('g65');if(st.sex==='F'&&a>=12&&a<=50)g.add('nusd')}return g}
function condsOf(st){const s=new Set(st.conds||[]);(st.icd||[]).forEach(code=>{const c=code.toUpperCase();Object.values(CD).forEach(cd=>cd.icd.forEach(p=>{if(p==='O'?/^O\d/.test(c):c.startsWith(p))s.add(cd.id)}))});if(st.preg)s.add('thai');if(st.bu)s.add('bu');return s}
function expand(items){const comps=[],foods=[];items.forEach((it,ei)=>{if(it.t==='d'||it.t==='e')comps.push({id:it.id,ei});else if(it.t==='c')D.combos[it.id][1].forEach(id=>comps.push({id,ei,via:D.combos[it.id][0]}));else if(it.t==='f')foods.push(it.id)});return{comps,foods}}
function compute(st){
 const{comps,foods}=expand(st.items||[]);const hits=[];const ids=[...new Set(comps.map(c=>c.id))];
 const add=h=>hits.push(h);
 /* trùng hoạt chất qua nhiều sản phẩm */
 ids.forEach(id=>{const es=new Set(comps.filter(c=>c.id===id).map(c=>c.ei));if(es.size>1)add({lv:id==='paracetamol'?3:2,type:'dup',a:id,title:DR[id].vi+' có trong '+es.size+' sản phẩm',hq:id==='paracetamol'?'Nguy cơ quá liều paracetamol, độc gan.':'Trùng hoạt chất, nguy cơ quá liều.',xt:id==='paracetamol'?'Cộng tổng liều từ mọi sản phẩm: tối đa 4 g/ngày ở người lớn (2–3 g/ngày ở người bệnh gan, nghiện rượu, suy dinh dưỡng).':'Cộng tổng liều, bỏ bớt một sản phẩm.'})});
 /* thuốc – thuốc */
 for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++){const A=ids[i],B=ids[j];const rs=[];D.dd.forEach(r=>{if((match(r[0],A)&&match(r[1],B))||(match(r[0],B)&&match(r[1],A)))rs.push(r)});rs.sort((x,y)=>y[2]-x[2]||(x[0][0]==='@')-(y[0][0]==='@')+(x[1][0]==='@')-(y[1][0]==='@'));const seen=[];rs.forEach(r=>{if(seen.length>=2)return;const g=GEN[r[0]+'|'+r[1]];if(seen.some(o=>o[3].slice(0,18)===r[3].slice(0,18)||(g&&(o[3]+o[4]).toLowerCase().includes(g))))return;seen.push(r);add({lv:r[2],type:'dd',a:A,b:B,rule:r[0]+'|'+r[1],title:DR[A].vi+' ↔ '+DR[B].vi,hq:r[3],cc:r[4],xt:r[5]})})}
 /* bộ ba hại thận */
 const has=c=>ids.some(id=>CLS[id].has(c));
 if((has('acei')||has('arb'))&&has('nsaid')&&(has('loop')||has('thiazide')||has('ksparing')))add({lv:3,type:'dd',title:'Bộ ba nguy hiểm cho thận: ức chế men chuyển/ARB + lợi tiểu + NSAID',hq:'Tăng mạnh nguy cơ suy thận cấp (nhất là người cao tuổi, mất nước).',cc:'Giảm tưới máu thận theo ba cơ chế cộng hợp.',xt:'Tránh NSAID; nếu bắt buộc, dùng ngắn ngày, đủ nước, kiểm tra creatinin.'});
 /* trùng nhóm */
 D.dup.forEach(([c,lv,txt])=>{const m=ids.filter(id=>CLS[id].has(c));if(m.length>1)add({lv,type:'dup',title:'Trùng nhóm '+clsName(c)+': '+m.map(id=>DR[id].vi).join(', '),hq:txt,xt:'Xem lại chỉ định, chỉ giữ một thuốc nếu không có lý do đặc biệt.'})});
 /* thực phẩm */
 foods.forEach(f=>ids.forEach(id=>D.df.forEach(r=>{if(r[0]===f&&match(r[1],id))add({lv:r[2],type:'df',a:id,f,title:DR[id].vi+' ↔ '+FD[f].vi,hq:r[3],cc:r[4],xt:r[5]})})));
 /* bệnh nền */
 const cs=condsOf(st);cs.forEach(c=>ids.forEach(id=>{const rs=D.dz.filter(r=>r[0]===c&&match(r[1],id)).sort((x,y)=>y[2]-x[2]);if(rs[0]){const r=rs[0];add({lv:r[2],type:'dz',a:id,c,title:DR[id].vi+' – '+CD[c].vi,hq:r[3],xt:r[4]})}}));
 /* tuổi, giới */
 const g=ageGroups(st);const ppSeen=new Set();g.forEach(k=>ids.forEach(id=>D.pp.forEach(r=>{if(r[0]===k&&match(r[1],id)&&!ppSeen.has(id+r[3])){ppSeen.add(id+r[3]);add({lv:r[2],type:'pp',a:id,title:DR[id].vi+' – '+({t2:'trẻ dưới 2 tuổi',t6:'trẻ dưới 6 tuổi',t8:'trẻ dưới 8 tuổi',t12:'trẻ dưới 12 tuổi',t16:'dưới 16 tuổi',t18:'dưới 18 tuổi',g65:'người từ 65 tuổi',nusd:'nữ trong tuổi sinh đẻ'}[k]),hq:r[3],xt:r[4]})}})));
 /* lưu ý khi dùng */
 if(st.notes!==false)ids.forEach(id=>{const rs=D.notes.filter(r=>match(r[0],id)).sort((x,y)=>y[1]-x[1]);if(rs[0])add({lv:rs[0][1],type:'nt',a:id,title:DR[id].vi,hq:rs[0][2],xt:rs[0][3]})});
 const order={dd:0,dup:1,dz:2,pp:3,df:4,nt:5};hits.sort((a,b)=>(a.type==='nt')-(b.type==='nt')||b.lv-a.lv||order[a.type]-order[b.type]);
 return{hits,ids,foods,conds:[...cs],groups:[...g]};
}
/* Tra theo một mục (khi câu hỏi chỉ nêu một thuốc/thực phẩm/bệnh) */
function explore(e){const out=[];
 if(e.t==='f'){D.df.filter(r=>r[0]===e.id).forEach(r=>out.push({lv:r[2],type:'df',title:FD[e.id].vi+' ↔ '+specLong(r[1]),hq:r[3],cc:r[4],xt:r[5]}))}
 else if(e.t==='z'){D.dz.filter(r=>r[0]===e.id).forEach(r=>out.push({lv:r[2],type:'dz',title:CD[e.id].vi+' – '+specLong(r[1]),hq:r[3],xt:r[4]}))}
 else{const ids=e.t==='c'?D.combos[e.id][1]:[e.id];ids.forEach(id=>{D.dd.forEach(r=>{let o=null;if(match(r[0],id))o=r[1];else if(match(r[1],id))o=r[0];if(o&&!(o[0]!=='@'&&o===id))out.push({lv:r[2],type:'dd',title:DR[id].vi+' ↔ '+specLong(o),hq:r[3],cc:r[4],xt:r[5]})});D.df.forEach(r=>{if(match(r[1],id))out.push({lv:r[2],type:'df',title:DR[id].vi+' ↔ '+FD[r[0]].vi,hq:r[3],cc:r[4],xt:r[5]})});D.dz.forEach(r=>{if(match(r[1],id))out.push({lv:r[2],type:'dz',title:DR[id].vi+' – '+CD[r[0]].vi,hq:r[3],xt:r[4]})});D.notes.forEach(r=>{if(match(r[0],id))out.push({lv:r[1],type:'nt',title:DR[id].vi,hq:r[2],xt:r[3]})})})}
 const seen=new Set();return out.filter(h=>{const k=h.title+h.hq;if(seen.has(k))return false;seen.add(k);return true}).sort((a,b)=>b.lv-a.lv)}
/* ---------- Tầng FDA (openFDA, cần mạng) ---------- */
const FDA_TTL=14*864e5;
function fdaCacheGet(k){try{const v=JSON.parse(localStorage.getItem('tt_fda_'+k)||'null');if(v&&Date.now()-v.t<FDA_TTL)return v.d}catch(e){}return undefined}
function fdaCacheSet(k,d){try{localStorage.setItem('tt_fda_'+k,JSON.stringify({t:Date.now(),d}))}catch(e){try{Object.keys(localStorage).filter(x=>x.startsWith('tt_fda_')).slice(0,20).forEach(x=>localStorage.removeItem(x));localStorage.setItem('tt_fda_'+k,JSON.stringify({t:Date.now(),d}))}catch(e2){}}}
async function fdaGet(o){const k=(o.eye?'e:':'')+o.en;const c=fdaCacheGet(k);if(c!==undefined)return c;
 const search='openfda.generic_name:"'+o.en+'"'+(o.eye?' AND openfda.route:"OPHTHALMIC"':'');
 const url='https://api.fda.gov/drug/label.json?search='+encodeURIComponent(search)+'&limit=8';
 const r=await fetch(url);if(r.status===404){fdaCacheSet(k,null);return null}if(r.status===429)throw new Error('429');if(!r.ok)throw new Error('HTTP '+r.status);
 const j=await r.json();const res=(j.results||[]).filter(x=>x.drug_interactions||x.contraindications||x.warnings_and_cautions||x.warnings);if(!res.length){fdaCacheSet(k,null);return null}
 res.sort((a,b)=>((b.drug_interactions?2:0)-(a.drug_interactions?2:0))||(((a.openfda||{}).generic_name||['x'.repeat(99)])[0].length-((b.openfda||{}).generic_name||['x'.repeat(99)])[0].length));
 const x=res[0],cut=(v,n)=>v?String(Array.isArray(v)?v.join(' '):v).slice(0,n):'';
 const d={gn:((x.openfda||{}).generic_name||[o.en])[0],bn:((x.openfda||{}).brand_name||[''])[0],set:x.set_id||'',boxed:cut(x.boxed_warning,4000),ci:cut(x.contraindications,6000),di:cut(x.drug_interactions,16000),warn:cut(x.warnings_and_cautions||x.warnings,16000),preg:cut(x.pregnancy||x.use_in_specific_populations,4000)};
 fdaCacheSet(k,d);return d}
const SEC={boxed:'Cảnh báo đóng khung',ci:'Chống chỉ định',di:'Tương tác thuốc',warn:'Cảnh báo – thận trọng',preg:'Thai kỳ / đối tượng đặc biệt'};
function kwOfDrug(id){const o=DR[id];const ks=[];if(o.en)ks.push(o.en.split(' ')[0]);if(!o.en)ks.push(norm(o.vi).split(' ')[0]);o.cls.forEach(c=>{const e=(D.cls[c]||[])[1];if(e)ks.push(...e.split('|'))});return[...new Set(ks.filter(k=>k&&k.length>2))]}
function scanLabel(d,targets){const out=[];if(!d)return out;Object.keys(SEC).forEach(sk=>{const txt=d[sk];if(!txt)return;const sents=txt.replace(/\s+/g,' ').split(/(?<=[.;:])\s+(?=[A-Z0-9(•-])/);targets.forEach(t=>{const rx=new RegExp('\\b('+t.kw.map(rxEsc).join('|')+')','i');let n=0;sents.forEach(s=>{if(n<2&&s.length<900&&rx.test(s)){n++;out.push({t:t.label,sec:SEC[sk],s,rx})}})})});return out}
/* ---------- Giao diện ---------- */
const CSS=`.tt{--c1:#14325a;--c2:#2364aa;--bd:#dbe3ee;--mu:#64748b;--bg:#f6f9fd;font-size:14.5px;line-height:1.5;color:#172536}
.tt *{box-sizing:border-box}.tt h3{margin:0 0 6px;font-size:16.5px;color:var(--c1)}.tt .tt-card{background:#fff;border:1px solid var(--bd);border-radius:14px;padding:14px 16px;margin:0 0 14px}
.tt .tt-lead{margin:0 0 10px;color:var(--mu);font-size:13.5px}.tt .tt-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.tt input[type=text],.tt input[type=number],.tt textarea,.tt select{font:inherit;color:inherit;border:1px solid #c9d5e4;border-radius:10px;padding:9px 11px;background:#fff;min-width:0}
.tt textarea{width:100%;min-height:64px;resize:vertical}.tt input:focus,.tt textarea:focus{outline:2px solid #9cc3f5;border-color:var(--c2)}
.tt button{font:inherit;cursor:pointer;border:1px solid #c9d5e4;background:#fff;color:var(--c1);border-radius:10px;padding:8px 12px;font-weight:600}
.tt button:hover{background:#eef4fc}.tt button.tt-pri{background:var(--c2);border-color:var(--c2);color:#fff}.tt button.tt-pri:hover{background:#1b5290}
.tt button.tt-ai{background:#0f8b8d;border-color:#0f8b8d;color:#fff}.tt button.tt-ai2{background:#b4532a;border-color:#b4532a;color:#fff}
.tt .tt-chip{display:inline-flex;align-items:center;gap:6px;border:1px solid #c9d5e4;border-radius:999px;padding:5px 6px 5px 12px;background:var(--bg);font-size:13.5px;margin:3px 4px 3px 0}
.tt .tt-chip b{font-weight:600}.tt .tt-chip .tt-x{border:0;background:transparent;padding:0 6px;font-size:16px;line-height:1;color:#8a99ad}.tt .tt-chip .tt-x:hover{color:#c62828;background:transparent}
.tt .tt-chip.tt-f{background:#fff6e8;border-color:#f1d2a3}.tt .tt-chip.tt-z{background:#eef8f3;border-color:#bfe3cf}.tt .tt-chip.tt-e{background:#edf5ff}
.tt .tt-ex{border-radius:999px;font-weight:500;font-size:13px;padding:6px 12px;color:#334155}
.tt .tt-box{position:relative;flex:1 1 260px}.tt .tt-box input{width:100%}
.tt .tt-sg{position:absolute;left:0;right:0;top:100%;margin-top:4px;background:#fff;border:1px solid var(--bd);border-radius:12px;box-shadow:0 10px 30px rgba(20,50,90,.15);max-height:340px;overflow:auto;z-index:50;display:none}
.tt .tt-sg div{padding:8px 12px;cursor:pointer;display:grid;grid-template-columns:26px 1fr;gap:0 6px}.tt .tt-sg div.tt-on,.tt .tt-sg div:hover{background:#eef4fc}
.tt .tt-sg small{grid-column:2;color:var(--mu);font-size:12px}
.tt .tt-sum{border-radius:12px;padding:11px 14px;font-weight:600;margin:0 0 10px}.tt .tt-sum.tt-ok{background:#e7f6ec;color:#1b7a3d}.tt .tt-sum.tt-l4{background:#fdecec;color:#a11d1d}.tt .tt-sum.tt-l3{background:#fdecec;color:#c62828}.tt .tt-sum.tt-l2{background:#fff4dc;color:#8a4e00}.tt .tt-sum.tt-l1{background:#fffbe6;color:#7a6200}
.tt .tt-hit{border:1px solid var(--bd);border-left:5px solid #ccc;border-radius:12px;padding:10px 13px;margin:0 0 9px;background:#fff}
.tt .tt-hit.tt-l4{border-left-color:#7f1d1d;background:#fff5f5}.tt .tt-hit.tt-l3{border-left-color:#dc2626}.tt .tt-hit.tt-l2{border-left-color:#f59e0b}.tt .tt-hit.tt-l1{border-left-color:#eab308}
.tt .tt-hit .tt-hd{display:flex;gap:8px;flex-wrap:wrap;align-items:baseline}.tt .tt-hit .tt-t{font-weight:700;color:var(--c1)}.tt .tt-tag{font-size:11.5px;font-weight:700;border-radius:999px;padding:2px 8px;background:#eef2f7;color:#475569}
.tt .tt-tag.tt-l4{background:#7f1d1d;color:#fff}.tt .tt-tag.tt-l3{background:#dc2626;color:#fff}.tt .tt-tag.tt-l2{background:#f59e0b;color:#fff}.tt .tt-tag.tt-l1{background:#fde68a;color:#5b4500}
.tt .tt-hit p{margin:4px 0 0}.tt .tt-hit .tt-k{color:var(--mu);font-weight:600}
.tt .tt-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}.tt label.tt-f{display:flex;flex-direction:column;gap:4px;font-size:13px;color:var(--mu);font-weight:600}
.tt .tt-seg{display:inline-flex;border:1px solid #c9d5e4;border-radius:10px;overflow:hidden}.tt .tt-seg button{border:0;border-radius:0;padding:8px 14px;font-weight:600}.tt .tt-seg button.tt-on{background:var(--c2);color:#fff}
.tt .tt-ck{display:inline-flex;gap:6px;align-items:center;font-weight:600;color:#334155;font-size:13.5px}
.tt .tt-ans{margin-top:12px;border:1px dashed #9cc3f5;background:#f5f9ff;border-radius:12px;padding:12px 14px;display:none}
.tt .tt-fda .tt-lb{border:1px solid var(--bd);border-radius:12px;padding:10px 13px;margin:0 0 9px}.tt .tt-fda .tt-q{margin:6px 0;padding:6px 10px;background:#f8fafc;border-left:3px solid #94a3b8;border-radius:6px;font-size:13.5px}
.tt .tt-fda mark{background:#fde68a;padding:0 2px;border-radius:3px}.tt .tt-fda details{margin-top:6px}.tt .tt-fda summary{cursor:pointer;color:var(--c2);font-weight:600;font-size:13px}
.tt .tt-fda pre{white-space:pre-wrap;font:inherit;font-size:13px;max-height:280px;overflow:auto;background:#f8fafc;padding:8px;border-radius:8px}
.tt .tt-muted{color:var(--mu);font-size:13px}.tt .tt-note{font-size:12.5px;color:var(--mu);margin:8px 0 0}
.tt-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#14325a;color:#fff;padding:10px 16px;border-radius:10px;font-weight:600;z-index:99999;box-shadow:0 8px 24px rgba(0,0,0,.25);max-width:90vw}
@media (max-width:600px){.tt .tt-card{padding:12px}.tt button{padding:8px 10px}}
@media print{.tt .tt-noprint{display:none!important}}`;
let cssDone=false;
function mount(root,opts){opts=opts||{};const KEY=opts.key||'tt_state_v1';
 if(!cssDone){const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);cssDone=true}
 let S={items:[],conds:[],icd:[],age:'',sex:'',preg:false,bu:false,notes:true,auto:true};try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
 root.classList.add('tt');
 root.innerHTML=`
<div class="tt-card"><h3>💬 Hỏi nhanh</h3><p class="tt-lead">Gõ câu hỏi có tên thuốc, thực phẩm hoặc bệnh. Ứng dụng tự nhận ra và trả lời từ dữ liệu có sẵn (không cần mạng).</p>
<div class="tt-row" style="margin-bottom:8px" data-r="exs"></div>
<textarea data-r="ask" placeholder="Ví dụ: Timolol nhỏ mắt dùng cho người bị hen được không?"></textarea>
<div class="tt-row tt-noprint" style="margin-top:8px"><button class="tt-pri" data-a="ask">Trả lời</button><button class="tt-ai" data-a="askgpt">🤖 Hỏi ChatGPT</button><button class="tt-ai2" data-a="askclaude">✳️ Hỏi Claude</button></div>
<div class="tt-ans" data-r="ans"></div></div>
<div class="tt-card"><h3>🧺 Thuốc, thực phẩm cần kiểm tra</h3><p class="tt-lead">Nhập hoạt chất hoặc biệt dược (gõ không dấu cũng được). Ứng dụng kiểm tra mọi cặp trong danh sách.</p>
<div class="tt-row"><div class="tt-box"><input type="text" data-r="q" placeholder="Gõ tên thuốc, biệt dược, thực phẩm… (vd: simva, Cosopt, bưởi)" autocomplete="off"><div class="tt-sg" data-r="sg"></div></div><button data-a="clear" class="tt-noprint">🗑 Xóa hết</button></div>
<div class="tt-row tt-noprint" style="margin-top:8px" data-r="qf"></div><div data-r="chips" style="margin-top:6px"></div></div>
<div class="tt-card"><h3>🧑‍⚕️ Người bệnh</h3><p class="tt-lead">Không bắt buộc. Nhập để có thêm cảnh báo thuốc – bệnh nền và theo tuổi, thai kỳ.</p>
<div class="tt-grid"><label class="tt-f">Tuổi (năm)<input type="number" min="0" max="120" step="0.1" data-r="age" placeholder="vd: 67 (trẻ 6 tháng: 0.5)"></label>
<label class="tt-f">Giới tính<span class="tt-seg" data-r="sex"><button data-v="M">Nam</button><button data-v="F">Nữ</button></span></label>
<label class="tt-f">Tình trạng<span class="tt-row"><label class="tt-ck"><input type="checkbox" data-r="preg"> Có thai</label><label class="tt-ck"><input type="checkbox" data-r="bu"> Cho con bú</label></span></label></div>
<div class="tt-row" style="margin-top:10px"><div class="tt-box"><input type="text" data-r="cq" placeholder="Bệnh nền hoặc mã ICD-10 (vd: hen, glôcôm góc đóng, H40.2, N18)" autocomplete="off"><div class="tt-sg" data-r="csg"></div></div>${opts.importPatient?`<button data-a="imp" class="tt-noprint">${esc(opts.importLabel||'⤵ Lấy thông tin người bệnh')}</button>`:''}</div>
<div data-r="cchips" style="margin-top:6px"></div></div>
<div class="tt-card"><div class="tt-row" style="justify-content:space-between"><h3>📋 Kết quả kiểm tra</h3><label class="tt-ck tt-noprint"><input type="checkbox" data-r="notes"> Hiện "Lưu ý khi dùng" (tác dụng trên mắt, thuốc nhỏ mắt)</label></div>
<div data-r="res"></div>
<div class="tt-row tt-noprint" style="margin-top:10px"><button class="tt-ai" data-a="gpt">🤖 Hỏi ChatGPT về danh sách này</button><button class="tt-ai2" data-a="claude">✳️ Hỏi Claude</button><button data-a="cpai">📋 Chép câu hỏi gửi AI</button><button data-a="copy">📄 Sao chép kết quả</button><button data-a="print">🖨 In phiếu</button></div>
<p class="tt-note">Câu hỏi gửi AI được soạn sẵn kèm danh sách thuốc, người bệnh, các cảnh báo đã phát hiện và đoạn trích tờ HDSD FDA, để AI trả lời dựa trên bằng chứng. ChatGPT/Claude mở ở tab mới bằng tài khoản của anh/chị.</p></div>
<div class="tt-card tt-fda"><div class="tt-row" style="justify-content:space-between"><h3>🌐 Đối chiếu tờ hướng dẫn sử dụng (FDA Mỹ – cần mạng)</h3><span class="tt-row tt-noprint"><label class="tt-ck"><input type="checkbox" data-r="auto"> Tự động tra</label><button data-a="fda">🔎 Tra ngay</button></span></div>
<p class="tt-lead">Đọc mục Tương tác, Chống chỉ định, Cảnh báo trong tờ HDSD (openFDA, khoảng 60.000 nhãn thuốc) của từng thuốc và tô đậm đoạn có nhắc tới thuốc, thực phẩm, bệnh còn lại. Nội dung gốc bằng tiếng Anh; nhãn thuốc tại Mỹ có thể khác thuốc lưu hành ở Việt Nam.</p>
<div data-r="fda"><p class="tt-muted">Thêm ít nhất một thuốc để đối chiếu.</p></div></div>
<p class="tt-note">⚠️ Dữ liệu tương tác do trợ lý AI biên soạn từ kiến thức dược lý chuẩn (tờ HDSD, Dược thư, BNF, Stockley…), chưa qua thẩm định của Hội đồng Thuốc và Điều trị. Kết quả chỉ để tham khảo; quyết định điều trị thuộc về người kê đơn. Không thấy cảnh báo không có nghĩa là chắc chắn an toàn. Phiên bản dữ liệu ${esc(D.ver)} · ${D.drugs.length} hoạt chất · ${D.dd.length+D.df.length+D.dz.length+D.pp.length} quy tắc.</p>`;
 const $=r=>root.querySelector('[data-r="'+r+'"]');
 const toast=m=>{const t=document.createElement('div');t.className='tt-toast';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2600)};
 const copyTxt=async t=>{try{await navigator.clipboard.writeText(t);return true}catch(e){const a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(e2){}a.remove();return ok}};
 /* ví dụ */
 const EX=['Aspirin và ibuprofen dùng chung được không?','Nước bưởi ảnh hưởng đến thuốc nào?','Timolol nhỏ mắt cho người bị hen?','Uống rượu khi dùng metronidazol?','Clarithromycin với simvastatin?','Tương tác thuốc nghiêm trọng là gì?'];
 $('exs').innerHTML=EX.map(x=>`<button class="tt-ex" data-ex="${esc(x)}">${esc(x)}</button>`).join('');
 $('qf').innerHTML='<span class="tt-muted">Thêm nhanh:</span>'+['buoi','ruou','sua_ca','vitk','cafe','thuocla','thaoduoc'].map(f=>`<button class="tt-ex" data-qf="${f}">${esc(FD[f].vi.split(/[,(]/)[0])}</button>`).join('');
 /* gợi ý */
 function bindSug(inp,box,types,onPick,extra){let list=[],hi=0;const paint=()=>{box.innerHTML=list.map((e,i)=>`<div class="${i===hi?'tt-on':''}" data-i="${i}"><span>${e.icd?'🏷️':ICON[e.t]}</span><span>${esc(e.label)}</span><small>${esc(e.sub)}</small></div>`).join('');box.style.display=list.length?'block':'none'};
  inp.addEventListener('input',()=>{list=suggest(inp.value,types);if(extra){const x=extra(inp.value);if(x)list.unshift(x)}hi=0;paint()});
  inp.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(!list.length)return;e.preventDefault();hi=(hi+(e.key==='ArrowDown'?1:-1)+list.length)%list.length;paint()}else if(e.key==='Enter'){e.preventDefault();if(list[hi]){onPick(list[hi]);inp.value='';list=[];paint()}}else if(e.key==='Escape'){list=[];paint()}});
  box.addEventListener('mousedown',e=>e.preventDefault());box.addEventListener('click',e=>{const d=e.target.closest('[data-i]');if(d){onPick(list[+d.dataset.i]);inp.value='';list=[];paint();inp.focus()}});
  inp.addEventListener('blur',()=>setTimeout(()=>{box.style.display='none'},150))}
 const addItem=e=>{if(!S.items.some(x=>x.t===e.t&&x.id===e.id))S.items.push({t:e.t,id:e.id});upd()};
 const addCond=e=>{if(e.icd){const c=e.id.toUpperCase();if(!S.icd.includes(c))S.icd.push(c)}else if(!S.conds.includes(e.id))S.conds.push(e.id);upd()};
 bindSug($('q'),$('sg'),['d','e','c','f'],addItem);
 bindSug($('cq'),$('csg'),['z'],addCond,v=>{const m=v.trim().toUpperCase().match(/^[A-Z]\d{2}(\.\d{1,2})?$/);if(!m)return null;const cs=condsOf({icd:[m[0]],conds:[]});return{icd:true,id:m[0],label:'Mã ICD-10 '+m[0],sub:cs.size?'→ '+[...cs].map(c=>CD[c].vi).join(', '):'(chưa có quy tắc riêng cho mã này)'}});
 const itemLabel=it=>it.t==='c'?D.combos[it.id][0]:it.t==='f'?FD[it.id].vi:DR[it.id].vi;
 function paintChips(){$('chips').innerHTML=S.items.length?S.items.map((it,i)=>`<span class="tt-chip tt-${it.t}"><span>${ICON[it.t]}</span><b>${esc(itemLabel(it))}</b><button class="tt-x" data-del="${i}" title="Bỏ">×</button></span>`).join(''):'<span class="tt-muted">Chưa có mục nào.</span>';
  const cs=condsOf(S);$('cchips').innerHTML=S.conds.map(c=>`<span class="tt-chip tt-z"><b>${esc(CD[c].vi)}</b><button class="tt-x" data-delc="${c}">×</button></span>`).join('')+S.icd.map(c=>{const m=condsOf({icd:[c],conds:[]});return`<span class="tt-chip tt-z"><b>ICD ${esc(c)}</b>${m.size?' <span class="tt-muted">→ '+esc([...m].map(x=>CD[x].vi).join(', '))+'</span>':''}<button class="tt-x" data-deli="${esc(c)}">×</button></span>`}).join('');
  $('age').value=S.age;$('preg').checked=!!S.preg;$('bu').checked=!!S.bu;$('notes').checked=S.notes!==false;$('auto').checked=S.auto!==false;$('sex').querySelectorAll('button').forEach(b=>b.classList.toggle('tt-on',b.dataset.v===S.sex))}
 const hitHTML=h=>`<div class="tt-hit ${LV[h.lv][2]}"><div class="tt-hd"><span class="tt-tag ${LV[h.lv][2]}">${LV[h.lv][0]} ${LV[h.lv][1]}</span><span class="tt-tag">${TYPE[h.type]}</span><span class="tt-t">${esc(h.title)}</span></div><p>${esc(h.hq)}</p>${h.cc?`<p><span class="tt-k">Cơ chế:</span> ${esc(h.cc)}</p>`:''}${h.xt?`<p><span class="tt-k">Xử trí:</span> ${esc(h.xt)}</p>`:''}</div>`;
 function summary(hits){const main=hits.filter(h=>h.type!=='nt');const c={4:0,3:0,2:0,1:0};main.forEach(h=>c[h.lv]++);const top=main.length?Math.max(...main.map(h=>h.lv)):0;
  const msg={4:'Có phối hợp CHỐNG CHỈ ĐỊNH – cần thay đổi điều trị.',3:'Có tương tác NGHIÊM TRỌNG – cân nhắc thay thế hoặc theo dõi chặt.',2:'Có tương tác mức TRUNG BÌNH – cần điều chỉnh, theo dõi.',1:'Chỉ có lưu ý mức nhẹ.'}[top];
  return top?`<div class="tt-sum ${LV[top][2]}">${LV[top][0]} ${msg}<br><span style="font-weight:500">${[4,3,2,1].filter(l=>c[l]).map(l=>LV[l][0]+' '+c[l]+' '+LV[l][1].toLowerCase()).join(' · ')}</span></div>`:''}
 let last=null;
 function render(){last=compute(S);const{hits,ids}=last;const n=S.items.length;
  if(!n){$('res').innerHTML='<p class="tt-muted">Thêm thuốc hoặc thực phẩm ở mục trên để kiểm tra.</p>';return}
  const main=hits.filter(h=>h.type!=='nt'),notes=hits.filter(h=>h.type==='nt');
  let h=summary(hits);if(!main.length)h+=`<div class="tt-sum tt-ok">✅ Chưa phát hiện tương tác trong dữ liệu ứng dụng (${ids.length} hoạt chất${last.foods.length?', '+last.foods.length+' thực phẩm':''}${last.conds.length?', '+last.conds.length+' bệnh nền/tình trạng':''}). Nên đối chiếu thêm tờ HDSD bên dưới hoặc hỏi AI.</div>`;
  h+=main.map(hitHTML).join('');if(notes.length)h+=`<h3 style="margin-top:12px;font-size:15px">👁️ Lưu ý khi dùng</h3>`+notes.map(hitHTML).join('');$('res').innerHTML=h}
 function upd(){save();paintChips();render();scheduleFda()}
 /* ---------- FDA ---------- */
 let fdaTimer=null,fdaRun=0;
 const scheduleFda=()=>{clearTimeout(fdaTimer);if(S.auto!==false)fdaTimer=setTimeout(runFda,900)};
 let fdaLast=[];
 async function runFda(){const my=++fdaRun;const{comps,foods}=expand(S.items);const ids=[...new Set(comps.map(c=>c.id))];const box=$('fda');
  if(!ids.length){box.innerHTML='<p class="tt-muted">Thêm ít nhất một thuốc để đối chiếu.</p>';fdaLast=[];return}
  if(typeof navigator!=='undefined'&&navigator.onLine===false){box.innerHTML='<p class="tt-muted">📴 Đang không có mạng – bỏ qua phần đối chiếu FDA. Kết quả kiểm tra ở trên vẫn đầy đủ.</p>';return}
  box.innerHTML='<p class="tt-muted">⏳ Đang tra tờ HDSD…</p>';const out=[];
  const cs=condsOf(S),g=ageGroups(S);
  for(const id of ids){if(my!==fdaRun)return;const o=DR[id];if(!o.en){out.push({id,msg:'Hoạt chất không lưu hành tại Mỹ – FDA không có tờ HDSD.'});continue}
   let d;try{d=await fdaGet(o)}catch(e){out.push({id,msg:String(e.message)==='429'?'FDA tạm giới hạn số lượt tra (quá nhiều lượt trong ngày/phút). Thử lại sau ít phút.':'Không kết nối được máy chủ FDA ('+esc(e.message)+').'});continue}
   if(!d){out.push({id,msg:'Không tìm thấy tờ HDSD trên openFDA.'});continue}
   const targets=[];ids.filter(x=>x!==id).forEach(x=>targets.push({label:DR[x].vi,kw:kwOfDrug(x)}));foods.forEach(f=>targets.push({label:FD[f].vi,kw:FD[f].en.split('|')}));cs.forEach(c=>targets.push({label:CD[c].vi,kw:CD[c].en.split('|')}));
   if(g.has('g65'))targets.push({label:'Người cao tuổi',kw:['geriatric','elderly']});if(g.has('t18'))targets.push({label:'Trẻ em',kw:['pediatric','children']});
   out.push({id,d,m:scanLabel(d,targets)})}
  if(my!==fdaRun)return;fdaLast=out;
  box.innerHTML=out.map(r=>{const o=DR[r.id];if(!r.d)return`<div class="tt-lb"><b>📄 ${esc(o.vi)}</b><p class="tt-muted" style="margin:4px 0 0">${r.msg}</p></div>`;
   const grp={};r.m.forEach(x=>(grp[x.t]=grp[x.t]||[]).push(x));
   const body=Object.keys(grp).length?Object.keys(grp).map(t=>`<p style="margin:8px 0 2px"><b>Nhắc tới ${esc(t)}:</b></p>`+grp[t].map(x=>`<div class="tt-q"><span class="tt-tag">${esc(x.sec)}</span> ${esc(x.s).replace(new RegExp(x.rx.source,'gi'),m=>'<mark>'+m+'</mark>')}</div>`).join('')).join(''):`<p class="tt-muted" style="margin:4px 0 0">${ids.length+foods.length+cs.size>1?'Không thấy đoạn nào nhắc trực tiếp tới các mục còn lại.':'Thêm thuốc, thực phẩm hoặc bệnh nền khác để đối chiếu.'}</p>`;
   const full=[['boxed',r.d.boxed],['ci',r.d.ci],['di',r.d.di]].filter(x=>x[1]).map(x=>`<details><summary>Xem nguyên văn mục ${SEC[x[0]]}</summary><pre>${esc(x[1])}</pre></details>`).join('');
   return`<div class="tt-lb"><b>📄 ${esc(o.vi)}</b> <span class="tt-muted">– nhãn FDA: ${esc(r.d.gn)}${r.d.bn?' ('+esc(r.d.bn)+')':''}</span>${r.d.boxed?' <span class="tt-tag tt-l3">Có cảnh báo đóng khung</span>':''}${body}${full}${r.d.set?`<p class="tt-muted" style="margin:6px 0 0">Nguồn: DailyMed set ${esc(r.d.set)}</p>`:''}</div>`}).join('')}
 /* ---------- AI ---------- */
 function patientTxt(){const p=[];if(S.age!=='')p.push(S.age+' tuổi');if(S.sex)p.push(S.sex==='M'?'nam':'nữ');if(S.preg)p.push('đang có thai');if(S.bu)p.push('đang cho con bú');const cs=condsOf(S);if(cs.size)p.push('bệnh nền/tình trạng: '+[...cs].filter(c=>c!=='thai'&&c!=='bu').map(c=>CD[c].vi).join(', '));if(S.icd.length)p.push('mã ICD: '+S.icd.join(', '));return p.join('; ')}
 function buildPrompt(question,lim){const r=last||compute(S);const lines=[];
  lines.push('Bạn là dược sĩ lâm sàng. Tôi là nhân viên y tế tại Việt Nam. Hãy trả lời bằng tiếng Việt, ngắn gọn, có cấu trúc.');
  const pt=patientTxt();if(pt)lines.push('Người bệnh: '+pt+'.');
  if(S.items.length)lines.push('Thuốc / thực phẩm đang dùng hoặc dự kiến: '+S.items.map(itemLabel).join('; ')+'.');
  const hs=r.hits.filter(h=>h.type!=='nt');if(hs.length&&lim>0){lines.push('Ứng dụng tra cứu nội bộ đã phát hiện:');hs.slice(0,lim).forEach(h=>lines.push('- ['+LV[h.lv][1]+'] '+h.title+': '+h.hq+(h.xt?' Xử trí: '+h.xt:'')))}
  if(lim>4&&fdaLast.length){const ex=[];fdaLast.forEach(x=>{if(x.m)x.m.slice(0,2).forEach(m=>ex.push('- Nhãn FDA '+DR[x.id].vi+' ('+m.sec+'): "'+m.s.slice(0,260)+'"'))});if(ex.length){lines.push('Trích tờ HDSD FDA:');lines.push(...ex.slice(0,6))}}
  lines.push('Câu hỏi: '+(question||'Hãy đánh giá toàn bộ tương tác thuốc – thuốc, thuốc – thực phẩm, thuốc – bệnh của danh sách trên.'));
  lines.push('Yêu cầu: (1) liệt kê các tương tác, chống chỉ định có ý nghĩa lâm sàng, xếp theo mức độ; (2) cơ chế ngắn gọn; (3) cách xử trí, theo dõi cụ thể, thuốc thay thế có tại Việt Nam; (4) nêu rõ điểm chưa chắc chắn và nguồn (Dược thư Quốc gia Việt Nam, tờ HDSD, BNF, Stockley). Không bịa thông tin; nếu không đủ dữ liệu hãy nói rõ.');
  return lines.join('\n')}
 async function openAI(which,question){const full=buildPrompt(question,12);await copyTxt(full);
  const base=which==='claude'?'https://claude.ai/new?q=':'https://chatgpt.com/?q=';let p=full,url=base+encodeURIComponent(p);
  if(url.length>7000){p=buildPrompt(question,4);url=base+encodeURIComponent(p)}if(url.length>7000){p=buildPrompt(question,0);url=base+encodeURIComponent(p)}
  const w=window.open(url,'_blank','noopener');toast(w===null?'Trình duyệt chặn cửa sổ mới – câu hỏi đã được chép, hãy mở '+(which==='claude'?'claude.ai':'chatgpt.com')+' và dán (Ctrl+V).':'Đã mở '+(which==='claude'?'Claude':'ChatGPT')+'. Câu hỏi đầy đủ cũng đã được chép – nếu chưa tự gửi, bấm Gửi hoặc dán (Ctrl+V).')}
 /* ---------- Hỏi nhanh ---------- */
 function answer(){const txt=$('ask').value.trim();const box=$('ans');if(!txt){box.style.display='none';return}
  const nt=norm(txt);const fq=D.faq.find(f=>f[0].split(',').some(k=>nt.includes(k)));
  const{found,icd}=parseText(txt);const drugs=found.filter(e=>'dec'.includes(e.t)),foods=found.filter(e=>e.t==='f'),conds=found.filter(e=>e.t==='z');
  let h='';
  if(!drugs.length&&!foods.length&&!conds.length&&!icd.length){h=fq?`<h3>📘 ${esc(fq[1])}</h3><p>${fq[2]}</p>`:`<p>Không nhận ra tên thuốc, thực phẩm hoặc bệnh trong câu hỏi. Hãy thử ghi rõ tên hoạt chất, hoặc bấm <b>🤖 Hỏi ChatGPT</b> để hỏi AI.</p>`}
  else{const tmp={items:[...drugs,...foods].map(e=>({t:e.t,id:e.id})),conds:conds.map(e=>e.id),icd,age:S.age,sex:S.sex,preg:S.preg,bu:S.bu,notes:true};
   const n=tmp.items.length;h=`<p class="tt-muted" style="margin:0 0 8px">Nhận ra: ${found.map(e=>ICON[e.t]+' '+esc(e.label)).join(' · ')}${icd.length?' · 🏷️ ICD '+icd.join(', '):''}</p>`;
   let hits=[];
   if(n>=2||(n>=1&&(tmp.conds.length||icd.length))){hits=compute(tmp).hits;const main=hits.filter(x=>x.type!=='nt');h+=summary(hits)+(main.length?'':`<div class="tt-sum tt-ok">✅ Không có quy tắc tương tác nào trong dữ liệu ứng dụng cho các mục này. Có thể hỏi AI để kiểm tra thêm.</div>`)+main.map(hitHTML).join('')+hits.filter(x=>x.type==='nt').map(hitHTML).join('')}
   else{const e=found[0];const ex=explore(e);h+=`<p style="margin:0 0 8px"><b>${esc(e.label)}</b> có ${ex.length} quy tắc trong dữ liệu ứng dụng${ex.length>25?' (hiển thị 25 quy tắc quan trọng nhất)':''}:</p>`+ex.slice(0,25).map(hitHTML).join('')}
   if(fq)h=`<p><b>${esc(fq[1])}:</b> ${fq[2]}</p>`+h;
   if(tmp.items.length||tmp.conds.length||icd.length)h+=`<div class="tt-row tt-noprint" style="margin-top:8px"><button data-a="addans">➕ Thêm các mục này vào danh sách kiểm tra</button></div>`;
   box._add=tmp}
  box.innerHTML=h;box.style.display='block'}
 /* ---------- Sao chép / in ---------- */
 function reportTxt(){const r=last||compute(S);const L=['PHIẾU KIỂM TRA TƯƠNG TÁC THUỐC – '+new Date().toLocaleString('vi-VN')];const pt=patientTxt();if(pt)L.push('Người bệnh: '+pt);L.push('Danh sách: '+(S.items.map(itemLabel).join('; ')||'(trống)'));L.push('');
  const main=r.hits.filter(h=>h.type!=='nt');if(!main.length)L.push('Chưa phát hiện tương tác trong dữ liệu ứng dụng.');main.forEach((h,i)=>{L.push((i+1)+'. ['+LV[h.lv][1]+' – '+TYPE[h.type]+'] '+h.title);L.push('   '+h.hq);if(h.cc)L.push('   Cơ chế: '+h.cc);if(h.xt)L.push('   Xử trí: '+h.xt)});
  const nts=r.hits.filter(h=>h.type==='nt');if(nts.length){L.push('');L.push('Lưu ý khi dùng:');nts.forEach(h=>L.push('- '+h.title+': '+h.hq+' '+h.xt))}
  L.push('');L.push('Kết quả tra cứu tham khảo – quyết định điều trị thuộc về người kê đơn.');return L.join('\n')}
 function doPrint(){const r=last||compute(S);const html=`<h2 style="margin:0 0 6px">Phiếu kiểm tra tương tác thuốc</h2><p style="margin:0 0 10px;color:#555">${esc(new Date().toLocaleString('vi-VN'))}${patientTxt()?' · '+esc(patientTxt()):''}</p><p><b>Danh sách:</b> ${esc(S.items.map(itemLabel).join('; ')||'(trống)')}</p>${summary(r.hits)}${r.hits.filter(h=>h.type!=='nt').map(hitHTML).join('')||'<p>Chưa phát hiện tương tác trong dữ liệu ứng dụng.</p>'}${r.hits.some(h=>h.type==='nt')?'<h3>Lưu ý khi dùng</h3>'+r.hits.filter(h=>h.type==='nt').map(hitHTML).join(''):''}<p style="font-size:12px;color:#666;margin-top:14px">Kết quả tra cứu tham khảo – quyết định điều trị thuộc về người kê đơn.</p>`;
  if(opts.printText)return opts.printText('PHIẾU KIỂM TRA TƯƠNG TÁC THUỐC',reportTxt());if(opts.print)return opts.print(html,'Phiếu kiểm tra tương tác thuốc');
  const w=window.open('','_blank');if(!w){toast('Trình duyệt chặn cửa sổ in.');return}w.document.write(`<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><title>Phiếu kiểm tra tương tác thuốc</title><style>body{font-family:system-ui,Segoe UI,Arial,sans-serif;margin:24px;color:#172536}${CSS.replace(/\.tt /g,'')}</style></head><body class="tt">${html}</body></html>`);w.document.close();w.focus();setTimeout(()=>w.print(),300)}
 /* ---------- Sự kiện ---------- */
 root.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||!root.contains(b))return;
  if(b.dataset.ex){$('ask').value=b.dataset.ex;answer();return}
  if(b.dataset.qf){addItem({t:'f',id:b.dataset.qf});return}
  if(b.dataset.del!=null){S.items.splice(+b.dataset.del,1);upd();return}
  if(b.dataset.delc){S.conds=S.conds.filter(c=>c!==b.dataset.delc);upd();return}
  if(b.dataset.deli){S.icd=S.icd.filter(c=>c!==b.dataset.deli);upd();return}
  if(b.dataset.v&&b.parentElement===$('sex')){S.sex=S.sex===b.dataset.v?'':b.dataset.v;upd();return}
  const a=b.dataset.a;if(!a)return;
  if(a==='ask')answer();
  else if(a==='askgpt'||a==='askclaude'){const q=$('ask').value.trim();if(!q){toast('Hãy nhập câu hỏi trước.');$('ask').focus();return}openAI(a==='askclaude'?'claude':'gpt',q)}
  else if(a==='addans'){const t=$('ans')._add;if(t){t.items.forEach(it=>{if(!S.items.some(x=>x.t===it.t&&x.id===it.id))S.items.push(it)});t.conds.forEach(c=>{if(!S.conds.includes(c))S.conds.push(c)});(t.icd||[]).forEach(c=>{if(!S.icd.includes(c))S.icd.push(c)});upd();toast('Đã thêm vào danh sách kiểm tra.')}}
  else if(a==='clear'){S.items=[];upd()}
  else if(a==='imp'){try{const p=await opts.importPatient();if(!p){toast('Chưa có thông tin người bệnh để lấy.');return}if(p.age!=null&&p.age!=='')S.age=String(p.age);if(p.sex)S.sex=p.sex;(p.icd||[]).forEach(c=>{c=String(c).toUpperCase().replace(/[†*]/g,'');if(c&&!S.icd.includes(c))S.icd.push(c)});upd();toast('Đã lấy thông tin người bệnh.')}catch(err){toast('Không lấy được thông tin.')}}
  else if(a==='gpt'||a==='claude'){if(!S.items.length){toast('Hãy thêm thuốc vào danh sách trước.');return}openAI(a==='claude'?'claude':'gpt','')}
  else if(a==='cpai'){const ok=await copyTxt(buildPrompt('',12));toast(ok?'Đã chép câu hỏi – dán vào ChatGPT, Claude hoặc AI bất kỳ.':'Không chép được.')}
  else if(a==='copy'){const ok=await copyTxt(reportTxt());toast(ok?'Đã sao chép kết quả.':'Không chép được.')}
  else if(a==='print')doPrint();
  else if(a==='fda')runFda()});
 $('ask').addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();answer()}});
 $('age').addEventListener('input',()=>{S.age=$('age').value;save();render()});
 $('preg').addEventListener('change',()=>{S.preg=$('preg').checked;upd()});$('bu').addEventListener('change',()=>{S.bu=$('bu').checked;upd()});
 $('notes').addEventListener('change',()=>{S.notes=$('notes').checked;upd()});$('auto').addEventListener('change',()=>{S.auto=$('auto').checked;save();if(S.auto)runFda()});
 paintChips();render();if(S.items.length&&S.auto!==false)scheduleFda();
 return{state:()=>S,compute:()=>compute(S),refresh:()=>{paintChips();render()}};
}
window.TTMod={mount,compute,parseText,explore,norm,data:D};
})();
