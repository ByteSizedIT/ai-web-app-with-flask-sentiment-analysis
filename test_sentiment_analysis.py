from SentimentAnalysisPackage.sentiment_analysis import sentiment_analyser
import unittest

class TestSentimentAnalyzer(unittest.TestCase):
    def test_sentiment_analyzer(self):
        # Test case for positive sentiment
        result_1 = sentiment_analyser('I love working with Python')
        self.assertEqual(result_1['label'], 'SENT_POSITIVE')
        # Test case for negative sentiment
        result_2 = sentiment_analyser('I hate working with Python')
        self.assertEqual(result_2['label'], 'SENT_NEGATIVE')
        # Test case for neutral sentiment
        result_3 = sentiment_analyser('I am neutral on Python')
        self.assertEqual(result_3['label'], 'SENT_NEUTRAL') 

unittest.main()
'''unittest.main():

Discover tests in the current module using the default loader (looks for unittest.TestCase subclasses and methods named test*; honors a load_tests function if you define one).
Parse command-line flags (e.g., -v for verbose, -q quiet, -f fail-fast, -c catch Ctrl-C, -b buffer output).
Run the tests with the default text runner and print a report.
Exit the process with a status code (0 on success, non-zero on failure) — unless you pass exit=False.'''


# TO CALL TESTS IN terminal: python3 test_sentiment_analysis.py