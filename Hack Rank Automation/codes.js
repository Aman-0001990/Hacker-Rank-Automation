module.exports={
    answers:[
        `#include <iostream>
#include <vector>
using namespace std;

int simpleArraySum(vector<int> ar) {
    int sum = 0;
    for (int i = 0; i < ar.size(); i++) {
        sum += ar[i];
    }
    return sum;
}

int main() {
    int n;
    cin >> n;

    vector<int> ar(n);
    for (int i = 0; i < n; i++) {
        cin >> ar[i];
    }

    int result = simpleArraySum(ar);
    cout << result << endl;

    return 0;
}
`,
`#include <iostream>
#include <vector>
using namespace std;

vector<int> compareTriplets(vector<int> a, vector<int> b) {
    int aliceScore = 0;
    int bobScore = 0;

    for (int i = 0; i < 3; i++) {
        if (a[i] > b[i]) {
            aliceScore++;
        } else if (a[i] < b[i]) {
            bobScore++;
        }
    }

    return {aliceScore, bobScore};
}

int main() {
    vector<int> a(3);
    vector<int> b(3);

    // Input for Alice
    for (int i = 0; i < 3; i++) {
        cin >> a[i];
    }

    // Input for Bob
    for (int i = 0; i < 3; i++) {
        cin >> b[i];
    }

    // Call the comparison function
    vector<int> result = compareTriplets(a, b);

    // Output result
    cout << result[0] << " " << result[1] << endl;

    return 0;
}


`,`#include <iostream>
#include <vector>
using namespace std;

long long aVeryBigSum(vector<long long> arr) {
    long long sum = 0;
    for (int i = 0; i < arr.size(); i++) {
        sum += arr[i];
    }
    return sum;
}

int main() {
    int n;
    cin >> n;

    vector<long long> arr(n);
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
    }

    long long result = aVeryBigSum(arr);
    cout << result << endl;

    return 0;
}
`,`#include <iostream>
#include <vector>
#include <cmath>    // for abs
using namespace std;

int diagonalDifference(vector<vector<int>> arr) {
    int n = arr.size();
    int primarySum = 0;
    int secondarySum = 0;

    for (int i = 0; i < n; i++) {
        primarySum += arr[i][i];           // Top-left to bottom-right
        secondarySum += arr[i][n - i - 1]; // Top-right to bottom-left
    }

    return abs(primarySum - secondarySum);
}

int main() {
    int n;
    cin >> n;

    vector<vector<int>> arr(n, vector<int>(n));
    
    for (int i = 0; i < n; i++) {         // Loop over rows
        for (int j = 0; j < n; j++) {     // Loop over columns
            cin >> arr[i][j];
        }
    }

    int result = diagonalDifference(arr);
    cout << result << endl;

    return 0;
}

`,
`
#include <iostream>
#include <vector>
#include <iomanip>  // for setprecision
using namespace std;

void plusMinus(vector<int> arr) {
    int positives = 0, negatives = 0, zeros = 0;
    int n = arr.size();

    for (int num : arr) {
        if (num > 0)
            positives++;
        else if (num < 0)
            negatives++;
        else
            zeros++;
    }

    // Print with 6 decimal places
    cout << fixed << setprecision(6);
    cout << (double)positives / n << endl;
    cout << (double)negatives / n << endl;
    cout << (double)zeros / n << endl;
}

int main() {
    int n;
    cin >> n;

    vector<int> arr(n);
    for (int i = 0; i < n; i++)
        cin >> arr[i];

    plusMinus(arr);
    return 0;
}
`,`
#include <iostream>
using namespace std;

void staircase(int n) {
    for (int i = 1; i <= n; i++) {
        // Print (n - i) spaces
        for (int j = 0; j < n - i; j++) {
            cout << " ";
        }
        // Print i hashes
        for (int j = 0; j < i; j++) {
            cout << "#";
        }
        // Move to the next line
        cout << endl;
    }
}

int main() {
    int n;
    cin >> n;
    staircase(n);
    return 0;
}

`
,`
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

void miniMaxSum(vector<long long> arr) {
    long long totalSum = 0;
    long long minVal = arr[0], maxVal = arr[0];

    for (int i = 0; i < 5; i++) {
        totalSum += arr[i];
        if (arr[i] < minVal) minVal = arr[i];
        if (arr[i] > maxVal) maxVal = arr[i];
    }

    cout << totalSum - maxVal << " " << totalSum - minVal << endl;
}

int main() {
    vector<long long> arr(5);
    for (int i = 0; i < 5; i++) {
        cin >> arr[i];
    }

    miniMaxSum(arr);
    return 0;
}

`,
`
#include <iostream>
#include <vector>
using namespace std;

int birthdayCakeCandles(vector<int> candles) {
    int maxHeight = candles[0];
    int count = 1;

    for (int i = 1; i < candles.size(); i++) {
        if (candles[i] > maxHeight) {
            maxHeight = candles[i];
            count = 1;  // new tallest found
        } else if (candles[i] == maxHeight) {
            count++;    // another tallest found
        }
    }

    return count;
}

int main() {
    int n;
    cin >> n;

    vector<int> candles(n);
    for (int i = 0; i < n; i++) {
        cin >> candles[i];
    }

    int result = birthdayCakeCandles(candles);
    cout << result << endl;

    return 0;
}

`    ]
}