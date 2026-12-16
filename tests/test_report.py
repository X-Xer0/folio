import unittest
from study.report import summarize_cell,read_medical
class Results(unittest.TestCase):
 def test_cluster(self):
  out=summarize_cell([('a',1),('a',None),('b',0)])
  self.assertEqual((out['families'],out['signals'],out['scored'],out['total']),(2,1,2,3))
  self.assertEqual(out['conditional'],.5)
  self.assertEqual(out['all_rate'],.333333)
 def test_unknown(self):
  self.assertIsNone(summarize_cell([('x',None)])['conditional'])
