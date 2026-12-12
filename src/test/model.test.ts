import { describe, expect, it } from 'vitest';
import { appraisal, getScenario, money, scenarios } from '@/data/model';
import financials from '@/data/financials.json';
describe('Supplied financial model',()=>{
 it('keeps the four appraisal headlines exactly as supplied',()=>{expect(appraisal.map(k=>k.value)).toEqual(['GHS 782,914','38.9%','1.68','4.50 years']);});
 it('selects the precomputed base case for an unknown scenario',()=>{expect(getScenario('unknown')).toEqual(scenarios[0]);});
 const supplied=[['Base case',782914,'38.9%','1.68','4.50 yrs',286192,'Accept'],['Subscribers 20% below plan',-631129,'19.7%','0.45','Beyond 2032',-238560,'Reject'],['Subscribers 20% above plan',2187751,'55.6%','2.90','3.89 yrs',736601,'Accept'],['Prices 10% lower',-36042,'28.2%','0.97','Beyond 2032',27293,'Reject'],['Staff costs 20% higher',18823,'28.9%','1.02','4.99 yrs',-250513,'Accept'],['Cloud hosting costs 50% higher',308356,'32.8%','1.27','4.78 yrs',145603,'Accept'],['WACC 5 points higher',357597,'38.9%','1.31','4.72 yrs',286192,'Accept'],['Combined downside (subscribers −20%, prices −10%, WACC +5 points)',-1472989,'9.2%','(0.28)','Beyond 2032',-819181,'Reject']] as const;
 for(const [name,npv,irr,pi,payback,cash,decision] of supplied)it(`preserves ${name} without recalculation`,()=>{expect(getScenario(name)).toEqual({name,npv,irr,pi,payback,cash,decision});});
 it('shows negative GHS values in parentheses',()=>{expect(money(-631129)).toBe('GHS (631,129)');});
 it('keeps exact income statement revenue, not rounded headlines',()=>{const income=financials.find(s=>s.number===6)?.blocks.find(b=>b.type==='table');expect(income?.rows?.find(r=>r[0]==='Revenue')).toEqual(['Revenue','–','622,980','2,404,398','5,412,156','9,556,760','14,337,698']);});
});
