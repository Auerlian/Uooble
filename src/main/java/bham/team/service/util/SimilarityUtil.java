package bham.team.service.util;

import java.util.Arrays;
import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;

public class SimilarityUtil {

    // Jaro-Winkler 字符串相似度算法
    public static double jaroWinklerSimilarity(String s1, String s2) {
        if (s1 == null || s2 == null) return 0.0;

        s1 = s1.toLowerCase();
        s2 = s2.toLowerCase();

        final int[] mtp = matches(s1, s2);
        float m = (float) mtp[0];
        if (m == 0) return 0f;
        float j = ((m / s1.length() + m / s2.length() + (m - mtp[1]) / m)) / 3;
        float jw = j < 0.7 ? j : j + Math.min(0.1f, 1f / mtp[3]) * mtp[2] * (1 - j);
        return jw;
    }

    private static int[] matches(String s1, String s2) {
        String max, min;
        if (s1.length() > s2.length()) {
            max = s1;
            min = s2;
        } else {
            max = s2;
            min = s1;
        }
        int range = Math.max(max.length() / 2 - 1, 0);
        int[] matchIndexes = new int[min.length()];
        boolean[] matchFlags = new boolean[max.length()];
        Arrays.fill(matchIndexes, -1);

        int matches = 0;
        for (int mi = 0; mi < min.length(); mi++) {
            char c1 = min.charAt(mi);
            for (int xi = Math.max(mi - range, 0), xn = Math.min(mi + range + 1, max.length()); xi < xn; xi++) {
                if (!matchFlags[xi] && c1 == max.charAt(xi)) {
                    matchIndexes[mi] = xi;
                    matchFlags[xi] = true;
                    matches++;
                    break;
                }
            }
        }

        char[] ms1 = new char[matches];
        char[] ms2 = new char[matches];
        for (int i = 0, si = 0; i < min.length(); i++) {
            if (matchIndexes[i] != -1) {
                ms1[si] = min.charAt(i);
                si++;
            }
        }
        for (int i = 0, si = 0; i < max.length(); i++) {
            if (matchFlags[i]) {
                ms2[si] = max.charAt(i);
                si++;
            }
        }

        int transpositions = 0;
        for (int mi = 0; mi < ms1.length; mi++) {
            if (ms1[mi] != ms2[mi]) transpositions++;
        }

        int prefix = 0;
        for (int mi = 0; mi < min.length(); mi++) {
            if (s1.charAt(mi) == s2.charAt(mi)) prefix++;
            else break;
        }

        return new int[] { matches, transpositions / 2, prefix, max.length() };
    }

    // 单词级模糊匹配（更精准）
    public static double tokenToTokenSimilarity(String query, String field) {
        if (query == null || field == null) return 0.0;

        String[] queryWords = query.toLowerCase().split("\\s+");
        String[] fieldWords = field.toLowerCase().split("\\s+");

        double total = 0.0;
        for (String qWord : queryWords) {
            double best = Arrays.stream(fieldWords).mapToDouble(fWord -> jaroWinklerSimilarity(qWord, fWord)).max().orElse(0.0);
            total += best;
        }

        return total / queryWords.length;
    }

    // 简单的 Jaccard 相似度
    public static double jaccardSimilarity(String a, String b) {
        if (a == null || b == null) return 0.0;

        a = a.toLowerCase();
        b = b.toLowerCase();

        Set<String> tokensA = new HashSet<>(Arrays.asList(a.split("\\s+")));
        Set<String> tokensB = new HashSet<>(Arrays.asList(b.split("\\s+")));

        Set<String> intersection = new HashSet<>(tokensA);
        intersection.retainAll(tokensB);

        Set<String> union = new HashSet<>(tokensA);
        union.addAll(tokensB);

        return union.isEmpty() ? 0.0 : (double) intersection.size() / union.size();
    }
}
