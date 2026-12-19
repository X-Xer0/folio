import unittest
from study.prose_data import source_allowed
from study.prose_report import summarize, calibration
from study.prose_calibrate import weights


class ProseTests(unittest.TestCase):
    def test_permission_filters(self):
        self.assertTrue(source_allowed('arxiv:2107.06710','arxiv.org/cs.LG',2021,set()))
        self.assertFalse(source_allowed('gutenberg:1','gutenberg.org/fiction',1900,{2}))
        self.assertFalse(source_allowed('se:q123','stackoverflow.com',2022,set()))
        self.assertFalse(source_allowed('reddit:q123','reddit.com',2021,set()))

    def test_group_class_weights(self):
        w=weights([('stack','se','se:a',0),('stack','se','se:a',1),
                   ('stack','se','se:a',1),('stack','se','se:b',0)])
        self.assertAlmostEqual(w[0]+w[3],w[1]+w[2])
        self.assertEqual(w[1],w[2])

    def test_report_counts_abstentions_and_cutoffs(self):
        rows=[('a',0,.1),('b',1,.9),('b',1,.8),('c',0,None)]
        r=summarize('all',rows)
        self.assertEqual([r[k] for k in ('total','low','middle','high','abstained','families')],[4,1,1,1,1,3])

    def test_calibration_uses_class_balance(self):
        rows=[('a',0,.2,.1,.3),('b',0,.2,.2,.4),('c',1,.8,.5,.6)]
        r=calibration('all',rows)
        self.assertEqual(r['brier'],.04)
        self.assertEqual(r['combined_auc'],1)
        self.assertEqual(r['ece'],.2)
