import unittest
from study.challenge import mix
class Cases(unittest.TestCase):
 def test_mix(self):
  a=' '.join(['human']*300)
  b=' '.join(['model']*300)
  self.assertEqual(mix(a,b).split().count('model'),100)
  self.assertIsNone(mix('short',b))
