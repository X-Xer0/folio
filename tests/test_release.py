import unittest
from study.audit import *
class Release(unittest.TestCase):
 def test_rights(self):
  with self.assertRaises(ValueError): partition_check({'x':'fit'},[],{'x':False})
 def test_near(self):
  a=' '.join('token'+str(i) for i in range(120))
  self.assertEqual(near_links([('a',a),('b',a+' c'),('c','unrelated text')]),[('a','b')])
 def test_bounds(self):
  with self.assertRaises(ValueError): upper_fpr(1.5,4)
 def test_holdout(self):
  self.assertTrue(holdout('gpt-6-luna'))
  self.assertFalse(holdout('deepseek-flash'))
