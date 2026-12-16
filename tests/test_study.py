import unittest
from study.audit import *

class Study(unittest.TestCase):
 def test_transitive_versions(self):
  self.assertIn('split',audit_families(dict.fromkeys('ABC',True),['AB','BC'],dict(A='dev',B='dev',C='test'))[1])
 def test_unknown_rights(self):
  self.assertIn('rights',audit_families({'x':None},[],{'x':'train'})[1])
 def test_dangling_link(self):
  self.assertRaises(ValueError,audit_families,{'A':True},['AB'],{'A':'dev'})
 def test_order_invariance(self):
  self.assertEqual(audit_families(dict.fromkeys('BA',True),['BA'],dict.fromkeys('BA','dev'))[0],{'A':'A','B':'A'})
 def test_mask(self):
  self.assertEqual(map_interval(1,19,20),'no signal')
  self.assertEqual(map_interval(1,19,10),'indeterminate')
 def test_denominators(self):
  self.assertEqual(summarize(list(enumerate(['signal']*6+['no signal','abstain','abstain','failure']))),(.6,.7))
 def test_duplicate_family(self):
  self.assertRaises(ValueError,summarize,[(1,'signal')]*2)
 def test_bounds(self):
  for n,k,a,v in [(2994,0,.05,False),(2995,0,.05,True),(5073,0,.00625,True),(10000,2,.00625,True),(10000,3,.00625,False)]:
   self.assertEqual(upper_fpr(k,n,a)<=.001,v)
  self.assertIsNone(upper_fpr(0,0,.05))
 def test_quoted_output(self):
  self.assertFalse(make_view([('quote','a '*1600),('body','x '*240)])['eligible'])
 def test_translated_discussion(self):
  self.assertTrue(make_view([('translated','x '*150),('body','x '*850)])['eligible'])
 def test_offset_roundtrip(self):
  v=make_view([('body','a'),('body','xyz')])
  self.assertEqual(v['text'][slice(*v['offsets'][1])],'xyz')
 def test_disclosure_blindness(self):
  self.assertEqual(make_view([('disclosure','X')])['text'],'')
 def test_unreliable_order(self):
  self.assertFalse(make_view([('unknown','x '*1200)])['eligible'])
 def test_abstain(self):
  v=make_view([('body','x '*1200),('unknown','unclear')])
  self.assertEqual(v['status'],'abstain')
  self.assertEqual(v['excluded'][1],'unknown')
 def test_unverified(self):
  from study.audit import verify_source
  with self.assertRaises(ValueError): verify_source('bad',{})
 def test_linked_split(self):
  from study.audit import partition_check
  with self.assertRaises(ValueError): partition_check({'a':'train','b':'test'},[('a','b')],{'a':True,'b':True})
