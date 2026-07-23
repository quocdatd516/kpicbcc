/**
 * ============================================================================
 * HỆ THỐNG ĐÁNH GIÁ KPI 46 VỊ TRÍ VIỆC LÀM CẤP XÃ (KHUNG 6 TRỤC KPI)
 * Căn cứ: Quy định 366-QĐ/TW, QĐ 399-QĐ/TU, QĐ 507-QĐ/TU & Hướng dẫn 02-HD/BTCTW
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // Global State
  
  // AI Smart Position Insights Mapping
  const AI_POSITION_INSIGHTS = {
  "A01": {
    "posTitle": "Bí thư Đảng ủy",
    "totalJobs": 73,
    "primaryAxis": 4,
    "primaryCount": 29,
    "primaryPct": 39.7,
    "axes": [
      4,
      2,
      1,
      6,
      3,
      5
    ],
    "axisCounts": {
      "1": 7,
      "2": 20,
      "3": 6,
      "4": 29,
      "5": 5,
      "6": 6
    },
    "summary": "Vị trí Bí thư Đảng ủy có tổng cộng 73 mã sản phẩm công việc; trong đó Trục 4 là Trục chính có số lượng mã CV lớn nhất (29 CV, chiếm 39.7%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "A02": {
    "posTitle": "Phó Bí thư Đảng ủy",
    "totalJobs": 64,
    "primaryAxis": 4,
    "primaryCount": 24,
    "primaryPct": 37.5,
    "axes": [
      4,
      2,
      1,
      3,
      5,
      6
    ],
    "axisCounts": {
      "1": 3,
      "2": 19,
      "3": 10,
      "4": 24,
      "5": 2,
      "6": 6
    },
    "summary": "Vị trí Phó Bí thư Đảng ủy có tổng cộng 64 mã sản phẩm công việc; trong đó Trục 4 là Trục chính có số lượng mã CV lớn nhất (24 CV, chiếm 37.5%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "B01": {
    "posTitle": "Chủ nhiệm Ủy ban Kiểm tra Đảng ủy",
    "totalJobs": 68,
    "primaryAxis": 4,
    "primaryCount": 13,
    "primaryPct": 19.1,
    "axes": [
      4,
      2,
      3
    ],
    "axisCounts": {
      "1": 5,
      "2": 41,
      "3": 6,
      "4": 13,
      "5": 2,
      "6": 1
    },
    "summary": "Vị trí Chủ nhiệm Ủy ban Kiểm tra Đảng ủy có tổng cộng 68 mã sản phẩm công việc; trong đó Trục 4 là Trục chính có số lượng mã CV lớn nhất (13 CV, chiếm 19.1%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "B02": {
    "posTitle": "Phó Chủ nhiệm Ủy ban Kiểm tra Đảng ủy",
    "totalJobs": 63,
    "primaryAxis": 4,
    "primaryCount": 12,
    "primaryPct": 19.0,
    "axes": [
      4,
      2,
      3
    ],
    "axisCounts": {
      "1": 5,
      "2": 37,
      "3": 6,
      "4": 12,
      "5": 2,
      "6": 1
    },
    "summary": "Vị trí Phó Chủ nhiệm Ủy ban Kiểm tra Đảng ủy có tổng cộng 63 mã sản phẩm công việc; trong đó Trục 4 là Trục chính có số lượng mã CV lớn nhất (12 CV, chiếm 19.0%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "B03": {
    "posTitle": "Ủy viên Ủy ban Kiểm tra Đảng ủy",
    "totalJobs": 52,
    "primaryAxis": 4,
    "primaryCount": 13,
    "primaryPct": 25.0,
    "axes": [
      4,
      2,
      3
    ],
    "axisCounts": {
      "1": 8,
      "2": 26,
      "3": 3,
      "4": 13,
      "5": 2,
      "6": 0
    },
    "summary": "Vị trí Ủy viên Ủy ban Kiểm tra Đảng ủy có tổng cộng 52 mã sản phẩm công việc; trong đó Trục 4 là Trục chính có số lượng mã CV lớn nhất (13 CV, chiếm 25.0%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "B04": {
    "posTitle": "Chánh Văn phòng Đảng ủy",
    "totalJobs": 66,
    "primaryAxis": 2,
    "primaryCount": 25,
    "primaryPct": 37.9,
    "axes": [
      2,
      4,
      3,
      1
    ],
    "axisCounts": {
      "1": 3,
      "2": 25,
      "3": 14,
      "4": 9,
      "5": 12,
      "6": 3
    },
    "summary": "Vị trí Chánh Văn phòng Đảng ủy có tổng cộng 66 mã sản phẩm công việc; trong đó Trục 2 là Trục chính có số lượng mã CV lớn nhất (25 CV, chiếm 37.9%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "B05": {
    "posTitle": "Phó Chánh Văn phòng Đảng ủy",
    "totalJobs": 60,
    "primaryAxis": 2,
    "primaryCount": 22,
    "primaryPct": 36.7,
    "axes": [
      2,
      4,
      3
    ],
    "axisCounts": {
      "1": 3,
      "2": 22,
      "3": 14,
      "4": 6,
      "5": 12,
      "6": 3
    },
    "summary": "Vị trí Phó Chánh Văn phòng Đảng ủy có tổng cộng 60 mã sản phẩm công việc; trong đó Trục 2 là Trục chính có số lượng mã CV lớn nhất (22 CV, chiếm 36.7%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "B06": {
    "posTitle": "Trưởng Ban Xây dựng Đảng Đảng ủy",
    "totalJobs": 145,
    "primaryAxis": 4,
    "primaryCount": 50,
    "primaryPct": 34.5,
    "axes": [
      4,
      2,
      3,
      5
    ],
    "axisCounts": {
      "1": 6,
      "2": 39,
      "3": 15,
      "4": 50,
      "5": 26,
      "6": 9
    },
    "summary": "Vị trí Trưởng Ban Xây dựng Đảng Đảng ủy có tổng cộng 145 mã sản phẩm công việc; trong đó Trục 4 là Trục chính có số lượng mã CV lớn nhất (50 CV, chiếm 34.5%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "B06A": {
    "posTitle": "Phó Trưởng Ban Xây dựng Đảng",
    "totalJobs": 149,
    "primaryAxis": 4,
    "primaryCount": 53,
    "primaryPct": 35.6,
    "axes": [
      4,
      2,
      3,
      5
    ],
    "axisCounts": {
      "1": 14,
      "2": 36,
      "3": 17,
      "4": 53,
      "5": 21,
      "6": 8
    },
    "summary": "Vị trí Phó Trưởng Ban Xây dựng Đảng có tổng cộng 149 mã sản phẩm công việc; trong đó Trục 4 là Trục chính có số lượng mã CV lớn nhất (53 CV, chiếm 35.6%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "B07": {
    "posTitle": "Kiểm tra viên chính",
    "totalJobs": 65,
    "primaryAxis": 4,
    "primaryCount": 12,
    "primaryPct": 18.5,
    "axes": [
      4,
      2,
      3
    ],
    "axisCounts": {
      "1": 6,
      "2": 39,
      "3": 6,
      "4": 12,
      "5": 2,
      "6": 0
    },
    "summary": "Vị trí Kiểm tra viên chính có tổng cộng 65 mã sản phẩm công việc; trong đó Trục 4 là Trục chính có số lượng mã CV lớn nhất (12 CV, chiếm 18.5%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "B08": {
    "posTitle": "Kiểm tra viên",
    "totalJobs": 57,
    "primaryAxis": 4,
    "primaryCount": 12,
    "primaryPct": 21.1,
    "axes": [
      4,
      2,
      3
    ],
    "axisCounts": {
      "1": 3,
      "2": 34,
      "3": 6,
      "4": 12,
      "5": 2,
      "6": 0
    },
    "summary": "Vị trí Kiểm tra viên có tổng cộng 57 mã sản phẩm công việc; trong đó Trục 4 là Trục chính có số lượng mã CV lớn nhất (12 CV, chiếm 21.1%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "B09": {
    "posTitle": "Chuyên viên về công tác kiểm tra",
    "totalJobs": 50,
    "primaryAxis": 4,
    "primaryCount": 12,
    "primaryPct": 24.0,
    "axes": [
      4,
      2,
      3
    ],
    "axisCounts": {
      "1": 3,
      "2": 30,
      "3": 3,
      "4": 12,
      "5": 2,
      "6": 0
    },
    "summary": "Vị trí Chuyên viên về công tác kiểm tra có tổng cộng 50 mã sản phẩm công việc; trong đó Trục 4 là Trục chính có số lượng mã CV lớn nhất (12 CV, chiếm 24.0%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "B10": {
    "posTitle": "Chuyên viên chính về Tổ chức xây dựng Đảng",
    "totalJobs": 77,
    "primaryAxis": 4,
    "primaryCount": 35,
    "primaryPct": 45.5,
    "axes": [
      4,
      2,
      3
    ],
    "axisCounts": {
      "1": 7,
      "2": 23,
      "3": 7,
      "4": 35,
      "5": 5,
      "6": 0
    },
    "summary": "Vị trí Chuyên viên chính về Tổ chức xây dựng Đảng có tổng cộng 77 mã sản phẩm công việc; trong đó Trục 4 là Trục chính có số lượng mã CV lớn nhất (35 CV, chiếm 45.5%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "B11": {
    "posTitle": "Chuyên viên về Tổ chức xây dựng Đảng",
    "totalJobs": 65,
    "primaryAxis": 4,
    "primaryCount": 32,
    "primaryPct": 49.2,
    "axes": [
      4,
      2,
      3
    ],
    "axisCounts": {
      "1": 4,
      "2": 20,
      "3": 5,
      "4": 32,
      "5": 4,
      "6": 0
    },
    "summary": "Vị trí Chuyên viên về Tổ chức xây dựng Đảng có tổng cộng 65 mã sản phẩm công việc; trong đó Trục 4 là Trục chính có số lượng mã CV lớn nhất (32 CV, chiếm 49.2%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "B12": {
    "posTitle": "Chuyên viên chính về Tuyên giáo và Dân vận",
    "totalJobs": 58,
    "primaryAxis": 4,
    "primaryCount": 15,
    "primaryPct": 25.9,
    "axes": [
      4,
      5,
      3,
      2
    ],
    "axisCounts": {
      "1": 3,
      "2": 10,
      "3": 6,
      "4": 15,
      "5": 16,
      "6": 8
    },
    "summary": "Vị trí Chuyên viên chính về Tuyên giáo và Dân vận có tổng cộng 58 mã sản phẩm công việc; trong đó Trục 4 là Trục chính có số lượng mã CV lớn nhất (15 CV, chiếm 25.9%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "B13": {
    "posTitle": "Chuyên viên về Tuyên giáo và Dân vận",
    "totalJobs": 52,
    "primaryAxis": 4,
    "primaryCount": 14,
    "primaryPct": 26.9,
    "axes": [
      4,
      5,
      3
    ],
    "axisCounts": {
      "1": 2,
      "2": 8,
      "3": 6,
      "4": 14,
      "5": 16,
      "6": 6
    },
    "summary": "Vị trí Chuyên viên về Tuyên giáo và Dân vận có tổng cộng 52 mã sản phẩm công việc; trong đó Trục 4 là Trục chính có số lượng mã CV lớn nhất (14 CV, chiếm 26.9%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "B14": {
    "posTitle": "Chuyên viên chính về Văn phòng cấp ủy",
    "totalJobs": 61,
    "primaryAxis": 2,
    "primaryCount": 20,
    "primaryPct": 32.8,
    "axes": [
      2,
      4,
      3,
      1
    ],
    "axisCounts": {
      "1": 7,
      "2": 20,
      "3": 14,
      "4": 6,
      "5": 12,
      "6": 2
    },
    "summary": "Vị trí Chuyên viên chính về Văn phòng cấp ủy có tổng cộng 61 mã sản phẩm công việc; trong đó Trục 2 là Trục chính có số lượng mã CV lớn nhất (20 CV, chiếm 32.8%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "B15": {
    "posTitle": "Chuyên viên về Văn phòng cấp ủy",
    "totalJobs": 49,
    "primaryAxis": 2,
    "primaryCount": 16,
    "primaryPct": 32.7,
    "axes": [
      2,
      4,
      3
    ],
    "axisCounts": {
      "1": 4,
      "2": 16,
      "3": 14,
      "4": 5,
      "5": 10,
      "6": 0
    },
    "summary": "Vị trí Chuyên viên về Văn phòng cấp ủy có tổng cộng 49 mã sản phẩm công việc; trong đó Trục 2 là Trục chính có số lượng mã CV lớn nhất (16 CV, chiếm 32.7%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "B16": {
    "posTitle": "Chuyên viên về chuyển đổi số",
    "totalJobs": 43,
    "primaryAxis": 3,
    "primaryCount": 19,
    "primaryPct": 44.2,
    "axes": [
      3,
      2,
      4
    ],
    "axisCounts": {
      "1": 4,
      "2": 6,
      "3": 19,
      "4": 7,
      "5": 7,
      "6": 0
    },
    "summary": "Vị trí Chuyên viên về chuyển đổi số có tổng cộng 43 mã sản phẩm công việc; trong đó Trục 3 là Trục chính có số lượng mã CV lớn nhất (19 CV, chiếm 44.2%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "B17": {
    "posTitle": "Cơ yếu viên",
    "totalJobs": 36,
    "primaryAxis": 3,
    "primaryCount": 4,
    "primaryPct": 11.1,
    "axes": [
      3,
      2,
      6
    ],
    "axisCounts": {
      "1": 2,
      "2": 15,
      "3": 4,
      "4": 0,
      "5": 4,
      "6": 11
    },
    "summary": "Vị trí Cơ yếu viên có tổng cộng 36 mã sản phẩm công việc; trong đó Trục 3 là Trục chính có số lượng mã CV lớn nhất (4 CV, chiếm 11.1%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "B18": {
    "posTitle": "Kế toán viên",
    "totalJobs": 42,
    "primaryAxis": 4,
    "primaryCount": 4,
    "primaryPct": 9.5,
    "axes": [
      4,
      2,
      3
    ],
    "axisCounts": {
      "1": 16,
      "2": 15,
      "3": 4,
      "4": 4,
      "5": 3,
      "6": 0
    },
    "summary": "Vị trí Kế toán viên có tổng cộng 42 mã sản phẩm công việc; trong đó Trục 4 là Trục chính có số lượng mã CV lớn nhất (4 CV, chiếm 9.5%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "B19": {
    "posTitle": "Văn thư, lưu trữ",
    "totalJobs": 41,
    "primaryAxis": 2,
    "primaryCount": 18,
    "primaryPct": 43.9,
    "axes": [
      2,
      3,
      4
    ],
    "axisCounts": {
      "1": 7,
      "2": 18,
      "3": 8,
      "4": 5,
      "5": 3,
      "6": 0
    },
    "summary": "Vị trí Văn thư, lưu trữ có tổng cộng 41 mã sản phẩm công việc; trong đó Trục 2 là Trục chính có số lượng mã CV lớn nhất (18 CV, chiếm 43.9%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "C01": {
    "posTitle": "Chủ tịch Ủy ban Mặt trận Tổ quốc Việt Nam cấp xã",
    "totalJobs": 55,
    "primaryAxis": 5,
    "primaryCount": 6,
    "primaryPct": 10.9,
    "axes": [
      5,
      4,
      2,
      1
    ],
    "axisCounts": {
      "1": 0,
      "2": 20,
      "3": 6,
      "4": 17,
      "5": 6,
      "6": 6
    },
    "summary": "Vị trí Chủ tịch Ủy ban Mặt trận Tổ quốc Việt Nam cấp xã có tổng cộng 55 mã sản phẩm công việc; trong đó Trục 5 là Trục chính có số lượng mã CV lớn nhất (6 CV, chiếm 10.9%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "C02": {
    "posTitle": "Phó Chủ tịch Ủy ban MTTQ Việt Nam cấp xã, Chủ tịch Hội Liên hiệp Phụ nữ cấp xã",
    "totalJobs": 55,
    "primaryAxis": 5,
    "primaryCount": 3,
    "primaryPct": 5.5,
    "axes": [
      5,
      4,
      2
    ],
    "axisCounts": {
      "1": 0,
      "2": 3,
      "3": 4,
      "4": 39,
      "5": 3,
      "6": 6
    },
    "summary": "Vị trí Phó Chủ tịch Ủy ban MTTQ Việt Nam cấp xã, Chủ tịch Hội Liên hiệp Phụ nữ cấp xã có tổng cộng 55 mã sản phẩm công việc; trong đó Trục 5 là Trục chính có số lượng mã CV lớn nhất (3 CV, chiếm 5.5%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "C03": {
    "posTitle": "Phó Chủ tịch Ủy ban MTTQ Việt Nam cấp xã, Chủ tịch Hội Nông dân cấp xã",
    "totalJobs": 55,
    "primaryAxis": 5,
    "primaryCount": 3,
    "primaryPct": 5.5,
    "axes": [
      5,
      1,
      4,
      2
    ],
    "axisCounts": {
      "1": 0,
      "2": 3,
      "3": 4,
      "4": 39,
      "5": 3,
      "6": 6
    },
    "summary": "Vị trí Phó Chủ tịch Ủy ban MTTQ Việt Nam cấp xã, Chủ tịch Hội Nông dân cấp xã có tổng cộng 55 mã sản phẩm công việc; trong đó Trục 5 là Trục chính có số lượng mã CV lớn nhất (3 CV, chiếm 5.5%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "C04": {
    "posTitle": "Phó Chủ tịch Ủy ban MTTQ Việt Nam cấp xã, Chủ tịch Hội Cựu chiến binh cấp xã",
    "totalJobs": 55,
    "primaryAxis": 4,
    "primaryCount": 36,
    "primaryPct": 65.5,
    "axes": [
      4,
      5,
      6,
      2
    ],
    "axisCounts": {
      "1": 0,
      "2": 3,
      "3": 4,
      "4": 36,
      "5": 6,
      "6": 6
    },
    "summary": "Vị trí Phó Chủ tịch Ủy ban MTTQ Việt Nam cấp xã, Chủ tịch Hội Cựu chiến binh cấp xã có tổng cộng 55 mã sản phẩm công việc; trong đó Trục 4 là Trục chính có số lượng mã CV lớn nhất (36 CV, chiếm 65.5%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "C06": {
    "posTitle": "Phó Chủ tịch Ủy ban MTTQ Việt Nam cấp xã, Bí thư Đoàn Thanh niên cấp xã",
    "totalJobs": 55,
    "primaryAxis": 5,
    "primaryCount": 3,
    "primaryPct": 5.5,
    "axes": [
      5,
      4,
      3,
      2
    ],
    "axisCounts": {
      "1": 0,
      "2": 20,
      "3": 9,
      "4": 17,
      "5": 3,
      "6": 6
    },
    "summary": "Vị trí Phó Chủ tịch Ủy ban MTTQ Việt Nam cấp xã, Bí thư Đoàn Thanh niên cấp xã có tổng cộng 55 mã sản phẩm công việc; trong đó Trục 5 là Trục chính có số lượng mã CV lớn nhất (3 CV, chiếm 5.5%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "C07": {
    "posTitle": "Phó Chủ tịch Hội Liên hiệp Phụ nữ cấp xã (kiêm nhiệm)",
    "totalJobs": 49,
    "primaryAxis": 5,
    "primaryCount": 17,
    "primaryPct": 34.7,
    "axes": [
      5,
      4,
      2
    ],
    "axisCounts": {
      "1": 0,
      "2": 2,
      "3": 4,
      "4": 26,
      "5": 17,
      "6": 0
    },
    "summary": "Vị trí Phó Chủ tịch Hội Liên hiệp Phụ nữ cấp xã (kiêm nhiệm) có tổng cộng 49 mã sản phẩm công việc; trong đó Trục 5 là Trục chính có số lượng mã CV lớn nhất (17 CV, chiếm 34.7%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "C08": {
    "posTitle": "Phó Chủ tịch Hội Nông dân cấp xã (kiêm nhiệm)",
    "totalJobs": 49,
    "primaryAxis": 5,
    "primaryCount": 17,
    "primaryPct": 34.7,
    "axes": [
      5,
      1,
      4
    ],
    "axisCounts": {
      "1": 0,
      "2": 2,
      "3": 4,
      "4": 26,
      "5": 17,
      "6": 0
    },
    "summary": "Vị trí Phó Chủ tịch Hội Nông dân cấp xã (kiêm nhiệm) có tổng cộng 49 mã sản phẩm công việc; trong đó Trục 5 là Trục chính có số lượng mã CV lớn nhất (17 CV, chiếm 34.7%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "C09": {
    "posTitle": "Phó Chủ tịch Hội Cựu chiến binh cấp xã (kiêm nhiệm)",
    "totalJobs": 49,
    "primaryAxis": 4,
    "primaryCount": 24,
    "primaryPct": 49.0,
    "axes": [
      4,
      5,
      6
    ],
    "axisCounts": {
      "1": 0,
      "2": 2,
      "3": 4,
      "4": 24,
      "5": 19,
      "6": 0
    },
    "summary": "Vị trí Phó Chủ tịch Hội Cựu chiến binh cấp xã (kiêm nhiệm) có tổng cộng 49 mã sản phẩm công việc; trong đó Trục 4 là Trục chính có số lượng mã CV lớn nhất (24 CV, chiếm 49.0%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "C11": {
    "posTitle": "Phó Bí thư Đoàn Thanh niên cấp xã (kiêm nhiệm)",
    "totalJobs": 49,
    "primaryAxis": 5,
    "primaryCount": 16,
    "primaryPct": 32.7,
    "axes": [
      5,
      4,
      3
    ],
    "axisCounts": {
      "1": 0,
      "2": 14,
      "3": 8,
      "4": 11,
      "5": 16,
      "6": 0
    },
    "summary": "Vị trí Phó Bí thư Đoàn Thanh niên cấp xã (kiêm nhiệm) có tổng cộng 49 mã sản phẩm công việc; trong đó Trục 5 là Trục chính có số lượng mã CV lớn nhất (16 CV, chiếm 32.7%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "C12": {
    "posTitle": "Chuyên viên về công tác MTTQ Việt Nam và các tổ chức chính trị - xã hội",
    "totalJobs": 33,
    "primaryAxis": 5,
    "primaryCount": 4,
    "primaryPct": 12.1,
    "axes": [
      5,
      4,
      2,
      3
    ],
    "axisCounts": {
      "1": 0,
      "2": 12,
      "3": 5,
      "4": 12,
      "5": 4,
      "6": 0
    },
    "summary": "Vị trí Chuyên viên về công tác MTTQ Việt Nam và các tổ chức chính trị - xã hội có tổng cộng 33 mã sản phẩm công việc; trong đó Trục 5 là Trục chính có số lượng mã CV lớn nhất (4 CV, chiếm 12.1%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "C13": {
    "posTitle": "Kế toán",
    "totalJobs": 45,
    "primaryAxis": 4,
    "primaryCount": 5,
    "primaryPct": 11.1,
    "axes": [
      4,
      2,
      3
    ],
    "axisCounts": {
      "1": 13,
      "2": 17,
      "3": 7,
      "4": 5,
      "5": 3,
      "6": 0
    },
    "summary": "Vị trí Kế toán có tổng cộng 45 mã sản phẩm công việc; trong đó Trục 4 là Trục chính có số lượng mã CV lớn nhất (5 CV, chiếm 11.1%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "C14": {
    "posTitle": "Chuyên viên hành chính",
    "totalJobs": 24,
    "primaryAxis": 2,
    "primaryCount": 14,
    "primaryPct": 58.3,
    "axes": [
      2,
      5,
      4,
      3
    ],
    "axisCounts": {
      "1": 4,
      "2": 14,
      "3": 0,
      "4": 0,
      "5": 4,
      "6": 2
    },
    "summary": "Vị trí Chuyên viên hành chính có tổng cộng 24 mã sản phẩm công việc; trong đó Trục 2 là Trục chính có số lượng mã CV lớn nhất (14 CV, chiếm 58.3%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "D01": {
    "posTitle": "Giám đốc Trung tâm Chính trị (kiêm nhiệm)",
    "totalJobs": 44,
    "primaryAxis": 4,
    "primaryCount": 10,
    "primaryPct": 22.7,
    "axes": [
      4,
      2,
      3,
      5
    ],
    "axisCounts": {
      "1": 2,
      "2": 18,
      "3": 5,
      "4": 10,
      "5": 9,
      "6": 0
    },
    "summary": "Vị trí Giám đốc Trung tâm Chính trị (kiêm nhiệm) có tổng cộng 44 mã sản phẩm công việc; trong đó Trục 4 là Trục chính có số lượng mã CV lớn nhất (10 CV, chiếm 22.7%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "D02": {
    "posTitle": "Phó Giám đốc Trung tâm Chính trị",
    "totalJobs": 44,
    "primaryAxis": 4,
    "primaryCount": 7,
    "primaryPct": 15.9,
    "axes": [
      4,
      2,
      3,
      5
    ],
    "axisCounts": {
      "1": 1,
      "2": 13,
      "3": 3,
      "4": 7,
      "5": 20,
      "6": 0
    },
    "summary": "Vị trí Phó Giám đốc Trung tâm Chính trị có tổng cộng 44 mã sản phẩm công việc; trong đó Trục 4 là Trục chính có số lượng mã CV lớn nhất (7 CV, chiếm 15.9%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "D03": {
    "posTitle": "Giảng viên hạng III",
    "totalJobs": 41,
    "primaryAxis": 4,
    "primaryCount": 8,
    "primaryPct": 19.5,
    "axes": [
      4,
      3,
      5
    ],
    "axisCounts": {
      "1": 5,
      "2": 17,
      "3": 7,
      "4": 8,
      "5": 4,
      "6": 0
    },
    "summary": "Vị trí Giảng viên hạng III có tổng cộng 41 mã sản phẩm công việc; trong đó Trục 4 là Trục chính có số lượng mã CV lớn nhất (8 CV, chiếm 19.5%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "D04": {
    "posTitle": "Quản lý đào tạo, bồi dưỡng hạng III",
    "totalJobs": 43,
    "primaryAxis": 2,
    "primaryCount": 17,
    "primaryPct": 39.5,
    "axes": [
      2,
      4,
      3
    ],
    "axisCounts": {
      "1": 8,
      "2": 17,
      "3": 6,
      "4": 6,
      "5": 6,
      "6": 0
    },
    "summary": "Vị trí Quản lý đào tạo, bồi dưỡng hạng III có tổng cộng 43 mã sản phẩm công việc; trong đó Trục 2 là Trục chính có số lượng mã CV lớn nhất (17 CV, chiếm 39.5%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "D05": {
    "posTitle": "Văn phòng, hành chính, quản trị, văn thư, lưu trữ hạng III",
    "totalJobs": 40,
    "primaryAxis": 2,
    "primaryCount": 13,
    "primaryPct": 32.5,
    "axes": [
      2,
      3,
      4
    ],
    "axisCounts": {
      "1": 6,
      "2": 13,
      "3": 8,
      "4": 5,
      "5": 6,
      "6": 2
    },
    "summary": "Vị trí Văn phòng, hành chính, quản trị, văn thư, lưu trữ hạng III có tổng cộng 40 mã sản phẩm công việc; trong đó Trục 2 là Trục chính có số lượng mã CV lớn nhất (13 CV, chiếm 32.5%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "D06": {
    "posTitle": "Kế toán viên Trung tâm Chính trị",
    "totalJobs": 45,
    "primaryAxis": 4,
    "primaryCount": 4,
    "primaryPct": 8.9,
    "axes": [
      4,
      2,
      3
    ],
    "axisCounts": {
      "1": 14,
      "2": 17,
      "3": 7,
      "4": 4,
      "5": 3,
      "6": 0
    },
    "summary": "Vị trí Kế toán viên Trung tâm Chính trị có tổng cộng 45 mã sản phẩm công việc; trong đó Trục 4 là Trục chính có số lượng mã CV lớn nhất (4 CV, chiếm 8.9%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "E01": {
    "posTitle": "Phục vụ, tạp vụ",
    "totalJobs": 17,
    "primaryAxis": 2,
    "primaryCount": 1,
    "primaryPct": 5.9,
    "axes": [
      2,
      5
    ],
    "axisCounts": {
      "1": 2,
      "2": 1,
      "3": 1,
      "4": 1,
      "5": 10,
      "6": 2
    },
    "summary": "Vị trí Phục vụ, tạp vụ có tổng cộng 17 mã sản phẩm công việc; trong đó Trục 2 là Trục chính có số lượng mã CV lớn nhất (1 CV, chiếm 5.9%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "E02": {
    "posTitle": "Bảo vệ",
    "totalJobs": 16,
    "primaryAxis": 6,
    "primaryCount": 4,
    "primaryPct": 25.0,
    "axes": [
      6,
      2,
      4
    ],
    "axisCounts": {
      "1": 6,
      "2": 5,
      "3": 1,
      "4": 0,
      "5": 0,
      "6": 4
    },
    "summary": "Vị trí Bảo vệ có tổng cộng 16 mã sản phẩm công việc; trong đó Trục 6 là Trục chính có số lượng mã CV lớn nhất (4 CV, chiếm 25.0%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  },
  "E03": {
    "posTitle": "Lái xe",
    "totalJobs": 16,
    "primaryAxis": 2,
    "primaryCount": 8,
    "primaryPct": 50.0,
    "axes": [
      2,
      6,
      4
    ],
    "axisCounts": {
      "1": 0,
      "2": 8,
      "3": 0,
      "4": 4,
      "5": 4,
      "6": 0
    },
    "summary": "Vị trí Lái xe có tổng cộng 16 mã sản phẩm công việc; trong đó Trục 2 là Trục chính có số lượng mã CV lớn nhất (8 CV, chiếm 50.0%), được xác định làm cơ sở đánh giá trọng tâm cốt lõi."
  }
};

  let currentPosId = 'A01';
  let chartRadar = null;
  let chartBar = null;
  let chartGauge = null;

  // DOM Elements
  const posSelect = document.getElementById('posSelect');
  const tbodyForm02 = document.getElementById('tbodyForm02');
  const tbodyForm03 = document.getElementById('tbodyForm03');
  const btnAddRow = document.getElementById('btnAddRow');
  const btnClearRows = document.getElementById('btnClearRows');
  const btnLoadSample = document.getElementById('btnLoadSample');
  const btnExportExcel = document.getElementById('btnExportExcel');
  const btnPrint = document.getElementById('btnPrint');
  const selectECause = document.getElementById('selectECause');
  const quotaNotice = document.getElementById('quotaNotice');

  // Initialize Application
  initDateStr();
  initPositionDropdown();
  initTabs();
  loadPosition('A01');
  initCharts();

  function initDateStr() {
    const el = document.getElementById('currentDateStr');
    if (!el) return;
    const now = new Date();
    const days = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
    const dayName = days[now.getDay()];
    const dd = String(now.getDate()).padStart(2, '0');
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const yyyy = now.getFullYear();
    el.innerHTML = `<i class="fa-solid fa-calendar-day"></i> ${dayName}, ngày ${dd}/${mm}/${yyyy}`;
  }

  // --------------------------------------------------------------------------
  // 1. COMMUNE-LEVEL POSITION DROPDOWN POPULATION
  // --------------------------------------------------------------------------
  function initPositionDropdown() {
    if (!window.KPI_46_POSITIONS || !window.KPI_46_POSITIONS.length) {
      console.error("Không tìm thấy dữ liệu KPI 46 vị trí việc làm!");
      return;
    }

    const groups = {
      'A': 'Khối Thường trực Đảng ủy xã',
      'B_UBKT': 'Khối Ủy ban Kiểm tra Đảng ủy xã',
      'B_BXD': 'Khối Ban Xây dựng Đảng Đảng ủy xã',
      'B_VP': 'Khối Văn phòng Đảng ủy xã',
      'C': 'Khối Ủy ban MTTQ & Đoàn thể xã',
      'D': 'Khối Trung tâm Chính trị xã',
      'E': 'Khối Phục vụ, Bảo vệ & Lái xe xã'
    };

    posSelect.innerHTML = '';
    const groupElements = {
      'A': document.createElement('optgroup'),
      'B_UBKT': document.createElement('optgroup'),
      'B_BXD': document.createElement('optgroup'),
      'B_VP': document.createElement('optgroup'),
      'C': document.createElement('optgroup'),
      'D': document.createElement('optgroup'),
      'E': document.createElement('optgroup')
    };

    groupElements['A'].label = groups['A'];
    groupElements['B_UBKT'].label = groups['B_UBKT'];
    groupElements['B_BXD'].label = groups['B_BXD'];
    groupElements['B_VP'].label = groups['B_VP'];
    groupElements['C'].label = groups['C'];
    groupElements['D'].label = groups['D'];
    groupElements['E'].label = groups['E'];

    const valid43Ids = new Set([
      'A01', 'A02',
      'B01', 'B02', 'B03', 'B04', 'B05', 'B06', 'B06A', 'B06B', 'B07', 'B08', 'B09', 'B10', 'B11', 'B12', 'B13', 'B14', 'B15', 'B16', 'B17', 'B18', 'B19',
      'C01', 'C02', 'C03', 'C04', 'C05', 'C06', 'C07', 'C08', 'C09', 'C10', 'C11', 'C12', 'C13', 'C14',
      'D01', 'D02', 'D03', 'D04', 'D05', 'D06',
      'E01', 'E02', 'E03'
    ]);

    window.KPI_46_POSITIONS.forEach(pos => {
      if (!valid43Ids.has(pos.posId)) return;

      const option = document.createElement('option');
      option.value = pos.posId;
      option.textContent = `[${pos.posId}] ${pos.posTitle}`;

      const id = pos.posId;
      if (id.startsWith('A')) {
        groupElements['A'].appendChild(option);
      } else if (id.startsWith('B01') || id.startsWith('B02') || id.startsWith('B03') || id.startsWith('B07') || id.startsWith('B08') || id.startsWith('B09')) {
        groupElements['B_UBKT'].appendChild(option);
      } else if (id === 'B06' || id === 'B06A' || id === 'B06B' || id.startsWith('B10') || id.startsWith('B11') || id.startsWith('B12') || id.startsWith('B13')) {
        groupElements['B_BXD'].appendChild(option);
      } else if (id.startsWith('B04') || id.startsWith('B05') || id.startsWith('B14') || id.startsWith('B15') || id.startsWith('B16') || id.startsWith('B17') || id.startsWith('B18') || id.startsWith('B19')) {
        groupElements['B_VP'].appendChild(option);
      } else if (id.startsWith('C')) {
        groupElements['C'].appendChild(option);
      } else if (id.startsWith('D')) {
        groupElements['D'].appendChild(option);
      } else if (id.startsWith('E')) {
        groupElements['E'].appendChild(option);
      }
    });

    Object.values(groupElements).forEach(optgroup => {
      if (optgroup.children.length > 0) {
        posSelect.appendChild(optgroup);
      }
    });

    posSelect.addEventListener('change', (e) => {
      currentPosId = e.target.value;
      console.log('posSelect changed to:', currentPosId);
      loadPosition(currentPosId);
    });
    posSelect.addEventListener('input', (e) => {
      currentPosId = e.target.value;
      console.log('posSelect input to:', currentPosId);
      loadPosition(currentPosId);
    });
  }

  // --------------------------------------------------------------------------
  // 2. TAB SWITCHING LOGIC
  // --------------------------------------------------------------------------
  function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-tab');

        tabBtns.forEach(b => b.classList.remove('active'));
        tabPanels.forEach(p => p.classList.remove('active'));

        btn.classList.add('active');
        document.getElementById(targetTab).classList.add('active');

        if (targetTab === 'tab-guide') {
          renderTab1AxesTable(currentPosId);
        } else if (targetTab === 'tab-charts') {
          updateCharts();
        }
      });
    });
  }

  // --------------------------------------------------------------------------
  // 3. LOAD POSITION & RESET TABLE
  // --------------------------------------------------------------------------
  const AXIS_NAMES_SHORT = {
    1: 'Trục 1: Phát triển KT-XH & Nhiệm vụ chính trị (14.0đ)',
    2: 'Trục 2: Thể chế, phân cấp phân quyền & Giám sát (18.0đ)',
    3: 'Trục 3: KHCN, Đổi mới sáng tạo & Chuyển đổi số (12.0đ)',
    4: 'Trục 4: Xây dựng Đảng & Hệ thống chính trị (10.0đ)',
    5: 'Trục 5: Văn hóa, Con người & An sinh xã hội (9.0đ)',
    6: 'Trục 6: Quốc phòng, An ninh & Đối ngoại (7.0đ)'
  };

  const AXIS_MAX_POINTS = { 1: 14.0, 2: 18.0, 3: 12.0, 4: 10.0, 5: 9.0, 6: 7.0 };
  const AXIS_OFFICIAL_NAMES = {
    1: 'Thực hiện mục tiêu phát triển kinh tế - xã hội và nhiệm vụ chính trị được giao',
    2: 'Hoàn thiện thể chế, đẩy mạnh phân cấp, phân quyền gắn với kiểm tra, giám sát',
    3: 'Thúc đẩy phát triển khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số',
    4: 'Xây dựng Đảng và hệ thống chính trị trong sạch, vững mạnh; giữ gìn đoàn kết, thống nhất nội bộ; phòng, chống tham nhũng, lãng phí, tiêu cực',
    5: 'Phát triển văn hóa, con người, bảo đảm an sinh xã hội, nâng cao đời sống Nhân dân',
    6: 'Củng cố quốc phòng, an ninh, giữ vững ổn định chính trị - xã hội; nâng cao hiệu quả đối ngoại và hội nhập quốc tế'
  };

  function updateAiInsight(posId) {
    try {
      const insight = AI_POSITION_INSIGHTS[posId];
      if (!insight) return;

      const titleEl = document.getElementById('aiPosTitleDisplay');
      const summaryEl = document.getElementById('aiRoleSummaryText');
      const badgesContainer = document.getElementById('aiFocusAxesBadges');

      if (titleEl) titleEl.textContent = `${insight.posTitle} (Mã VTVL: ${posId})`;
      if (summaryEl) summaryEl.textContent = insight.summary;

      if (badgesContainer) {
        badgesContainer.innerHTML = '';
        const primaryTag = document.createElement('span');
        primaryTag.className = 'ai-focus-tag';
        primaryTag.style.backgroundColor = '#059669';
        primaryTag.style.color = '#ffffff';
        primaryTag.innerHTML = `<i class="fa-solid fa-star"></i> TRỤC CHÍNH: ${AXIS_NAMES_SHORT[insight.primaryAxis]} (${insight.primaryCount} CV - ${insight.primaryPct}%)`;
        badgesContainer.appendChild(primaryTag);

        insight.axes.forEach(axisId => {
          if (axisId !== insight.primaryAxis) {
            const tag = document.createElement('span');
            tag.className = 'ai-focus-tag';
            tag.innerHTML = `<i class="fa-solid fa-crosshairs"></i> ${AXIS_NAMES_SHORT[axisId]} (${insight.axisCounts[axisId]} CV)`;
            badgesContainer.appendChild(tag);
          }
        });
      }
    } catch (e) {
      console.error("Error in updateAiInsight:", e);
    }
  }

  function renderTab1AxesTable(posId) {
    try {
      const pos = getPosData(posId);
      if (!pos) return;

      const titleEl = document.getElementById('tab1AxesTitle');
      const insight = AI_POSITION_INSIGHTS[posId];

      if (titleEl) {
        const primaryStr = insight ? ` <span style="color:#059669; font-weight:800; font-size: 0.95rem;">[TRỤC CHÍNH ĐÁNH GIÁ: Trục ${insight.primaryAxis} - ${insight.primaryCount} Mã CV (${insight.primaryPct}%)]</span>` : '';
        titleEl.innerHTML = `<i class="fa-solid fa-cubes"></i> Cấu Trúc Khung 6 Trục Đánh Giá KPI Chuyên Biệt VTVL: <span style="color:#b71c1c;">${pos.posTitle} (${pos.posId})</span>${primaryStr} (Tổng 70.0 Điểm Scale)`;
      }

      const tbody = document.getElementById('tbodyTab1Axes');
      if (!tbody) return;

      tbody.innerHTML = '';

      const focusAxes = insight ? insight.axes : [1, 2];

      const axisJobs = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] };
      pos.jobs.forEach(j => {
        const aid = j.axisId || 1;
        if (axisJobs[aid]) axisJobs[aid].push(j);
      });

      for (let aid = 1; aid <= 6; aid++) {
        const jobList = axisJobs[aid] || [];
        const count = jobList.length;
        const sumCoeff = jobList.reduce((acc, j) => acc + (j.coeff || 1.0), 0);
        const isPrimary = insight && insight.primaryAxis === aid;
        const isFocus = focusAxes.includes(aid);
        
        let badgeHtml = '';
        if (isPrimary) {
          badgeHtml = ` <span class="badge" style="background:#059669; color:#fff; font-size:0.76rem; font-weight:700; padding:3px 8px; border-radius:4px; margin-left:6px;"><i class="fa-solid fa-star"></i> TRỤC CHÍNH CHỦ ĐẠO (${count} CV - ${insight.primaryPct}%)</span>`;
        } else if (isFocus) {
          badgeHtml = ` <span class="badge-gold-sm" style="margin-left:6px;"><i class="fa-solid fa-crown"></i> Trục Phối Hợp (${count} CV)</span>`;
        }

        const sampleTitles = jobList.slice(0, 3).map(j => j.title).join('; ');
        const sampleStr = sampleTitles ? sampleTitles : 'Nhiệm vụ chỉ đạo / thực hiện theo phân công đột xuất của cấp ủy, chính quyền.';

        const outputs = jobList.map(j => j.output).filter(Boolean);
        const sampleOutputs = outputs.length ? outputs.slice(0, 2).join('; ') : 'Hồ sơ, văn bản, biên bản minh chứng nghiệm thu được duyệt.';

        const tr = document.createElement('tr');
        tr.className = 'axis-row-sync';
        if (isPrimary) {
          tr.style.backgroundColor = '#ecfdf5';
          tr.style.borderLeft = '5px solid #059669';
        } else if (isFocus) {
          tr.style.backgroundColor = '#fffbeb';
        }

        tr.innerHTML = `
          <td class="text-center font-bold" style="vertical-align: middle;">
            <span style="display:inline-block; padding: 4px 10px; background: ${isPrimary ? '#059669' : '#1e293b'}; color:#fff; border-radius:6px; font-size:0.85rem;">Trục ${aid}</span>
          </td>
          <td class="font-bold" style="vertical-align: middle;">
            <div style="font-size: 0.92rem; color: #0f172a; line-height: 1.35;">${AXIS_OFFICIAL_NAMES[aid]}</div>
            <div style="margin-top: 4px;">${badgeHtml}</div>
          </td>
          <td class="text-center font-bold" style="vertical-align: middle; color: var(--party-red-bright); font-size: 0.95rem;">
            Phân bổ động / 70.0đ
          </td>
          <td style="vertical-align: middle;">
            <div style="margin-bottom: 0.4rem; display: flex; gap: 0.5rem; flex-wrap: wrap; align-items: center;">
              <span class="badge ${isPrimary ? 'badge-excellent' : (count > 0 ? 'badge-good' : 'badge-fair')}"><i class="fa-solid fa-list-check"></i> ${count} mã sản phẩm CV (VTVL ${posId})</span>
              <span class="badge ${sumCoeff > 0 ? 'badge-excellent' : 'badge-fair'}"><i class="fa-solid fa-weight-hanging"></i> Tổng hệ số: ${sumCoeff.toFixed(1)}</span>
              ${count === 0 ? '<span class="badge badge-fair" style="background:#64748b;"><i class="fa-solid fa-circle-info"></i> Quý này chưa phân công CV trục này (Không trừ điểm hụt)</span>' : ''}
            </div>
            <div style="font-size: 0.85rem; color: #1e293b; margin-bottom: 0.3rem; line-height: 1.45;">
              <strong>Nhiệm vụ đặc thù tiêu biểu:</strong> <em>${sampleStr}</em>
            </div>
            <div style="font-size: 0.82rem; color: #047857; line-height: 1.4;">
              <strong>Sản phẩm đầu ra / Minh chứng:</strong> <span>${sampleOutputs}</span>
            </div>
          </td>
        `;
        tbody.appendChild(tr);
      }
    } catch (e) {
      console.error("Error in renderTab1AxesTable:", e);
    }
  }

  function loadPosition(posId) {
    try {
      const pos = getPosData(posId);
      if (!pos) {
        console.warn("No position data found for:", posId);
        return;
      }
      currentPosId = posId;

      const el1 = document.getElementById('statStandardVol');
      if (el1) el1.textContent = (pos.standardVolume || 44.0).toFixed(2);
      const el2 = document.getElementById('valE_StandardKl');
      if (el2) el2.textContent = (pos.standardVolume || 44.0).toFixed(2);

      updateAiInsight(posId);
      renderTab1AxesTable(posId);

      if (tbodyForm02) {
        tbodyForm02.innerHTML = '';
        addRowForm02();
      }
      recalculateAll();
    } catch (err) {
      console.error("Error in loadPosition:", err);
    }
  }

  function getPosData(posId) {
    return window.KPI_46_POSITIONS.find(p => p.posId === posId);
  }

  // --------------------------------------------------------------------------
  // 4. MẪU 02: DYNAMIC ROW MANAGEMENT (THÊM DÒNG CÔNG VIỆC SẢN PHẨM)
  // --------------------------------------------------------------------------
  if (btnAddRow) {
    btnAddRow.addEventListener('click', (e) => {
      e.preventDefault();
      console.log("btnAddRow button clicked");
      try {
        addRowForm02();
      } catch (err) {
        console.error("Error adding row:", err);
      }
    });
  }

  if (btnClearRows) {
    btnClearRows.addEventListener('click', (e) => {
      e.preventDefault();
      if (confirm("Bạn có chắc chắn muốn xóa toàn bộ dòng công việc đã nhập?")) {
        if (tbodyForm02) tbodyForm02.innerHTML = '';
        addRowForm02();
        recalculateAll();
      }
    });
  }

  function addRowForm02(rowData = null) {
    try {
      const pos = getPosData(currentPosId);
      if (!pos) {
        console.warn("addRowForm02: Position not found:", currentPosId);
        return;
      }

      if (!tbodyForm02) {
        console.error("addRowForm02: tbodyForm02 element is null");
        return;
      }

      const rowIndex = tbodyForm02.children.length + 1;
      const tr = document.createElement('tr');

      let jobOptions = `<option value="">-- Chọn mã CV --</option>`;
      jobOptions += `<option value="CUSTOM" ${rowData && rowData.code === 'CUSTOM' ? 'selected' : ''}>[TỰ NHẬP] Nhiệm vụ bổ sung / đột xuất</option>`;
      pos.jobs.forEach(j => {
        const selected = rowData && rowData.code === j.code ? 'selected' : '';
        let prefix = '⚪ ';
        let tag = '';
        if (j.isFocus) {
          prefix = '⭐ ';
          tag = ' [Trọng tâm]';
        } else if (j.isCoord) {
          prefix = '🔹 ';
          tag = ' [Phối hợp]';
        }
        jobOptions += `<option value="${j.code}" ${selected}>${prefix}${j.code}${tag} - ${j.title}</option>`;
      });

      const initialAxis = rowData ? (rowData.axisId || 1) : 1;
      const initialHs = rowData ? (rowData.hs !== undefined ? rowData.hs : 1.0) : 1.0;

      tr.innerHTML = `
        <td class="text-center font-bold row-stt">${rowIndex}</td>
        <td class="cell-editable">
          <select class="select-job form-control" style="font-size: 0.8rem;">
            ${jobOptions}
          </select>
        </td>
        <td class="text-center cell-editable">
          <select class="select-axis form-control text-center" style="font-size: 0.8rem; padding: 2px;">
            <option value="1" ${initialAxis == 1 ? 'selected' : ''}>1</option>
            <option value="2" ${initialAxis == 2 ? 'selected' : ''}>2</option>
            <option value="3" ${initialAxis == 3 ? 'selected' : ''}>3</option>
            <option value="4" ${initialAxis == 4 ? 'selected' : ''}>4</option>
            <option value="5" ${initialAxis == 5 ? 'selected' : ''}>5</option>
            <option value="6" ${initialAxis == 6 ? 'selected' : ''}>6</option>
          </select>
        </td>
        <td class="cell-editable">
          <input type="text" class="input-title form-control" value="${rowData ? (rowData.title || '') : ''}" placeholder="Tên nhiệm vụ / sản phẩm...">
        </td>
        <td class="cell-editable">
          <input type="number" step="0.5" min="0" class="input-sl-giao text-center form-control" value="${rowData ? (rowData.slGiao !== undefined ? rowData.slGiao : 1) : 1}">
        </td>
        <td class="text-center cell-editable">
          <input type="number" step="0.1" min="0.1" max="5.0" class="input-hs text-center form-control" value="${typeof initialHs === 'number' ? initialHs.toFixed(1) : '1.0'}" style="font-size: 0.8rem; padding: 2px;">
        </td>
        <td class="cell-editable">
          <input type="number" step="5" min="0" max="100" class="input-ty-trong text-center form-control" value="${rowData ? (rowData.tyTrong !== undefined ? rowData.tyTrong : 100) : 100}">
        </td>
        <td class="text-center cell-calc cell-kl-giao">0.00</td>
        <td class="cell-editable">
          <input type="text" class="input-deadline form-control" value="${rowData ? (rowData.deadline || '30/06/2026') : '30/06/2026'}">
        </td>
        <td class="cell-editable">
          <input type="text" class="input-evidence form-control" value="${rowData ? (rowData.evidence || 'Đã hoàn thành sản phẩm/kế hoạch được duyệt.') : 'Đã hoàn thành sản phẩm/kế hoạch được duyệt.'}">
        </td>
        <td class="cell-editable">
          <input type="number" step="0.5" min="0" class="input-sl-ht text-center form-control" value="${rowData ? (rowData.slHt !== undefined ? rowData.slHt : 1) : 1}">
        </td>
        <td class="text-center cell-calc cell-kl-ht">0.00</td>
        <td class="cell-editable">
          <select class="select-grade-b form-control text-center">
            <option value="100" ${rowData && rowData.b == 100 ? 'selected' : ''}>100 (Xuất sắc)</option>
            <option value="95" ${rowData && rowData.b == 95 ? 'selected' : ''}>95 (Tốt)</option>
            <option value="85" ${rowData && rowData.b == 85 ? 'selected' : ''}>85 (Sửa 2 lần)</option>
            <option value="70" ${rowData && rowData.b == 70 ? 'selected' : ''}>70 (Hạn chế)</option>
            <option value="50" ${rowData && rowData.b == 50 ? 'selected' : ''}>50 (Kém)</option>
            <option value="30" ${rowData && rowData.b == 30 ? 'selected' : ''}>30 (Rất thấp)</option>
            <option value="0" ${rowData && rowData.b == 0 ? 'selected' : ''}>0 (Không HT)</option>
          </select>
        </td>
        <td class="cell-editable">
          <select class="select-grade-c form-control text-center">
            <option value="100" ${rowData && rowData.c == 100 ? 'selected' : ''}>100 (Đúng hạn)</option>
            <option value="95" ${rowData && rowData.c == 95 ? 'selected' : ''}>95 (Chậm 1-2d)</option>
            <option value="85" ${rowData && rowData.c == 85 ? 'selected' : ''}>85 (Chậm 3-5d)</option>
            <option value="70" ${rowData && rowData.c == 70 ? 'selected' : ''}>70 (Chậm 6-10d)</option>
            <option value="50" ${rowData && rowData.c == 50 ? 'selected' : ''}>50 (Chậm >10d)</option>
            <option value="0" ${rowData && rowData.c == 0 ? 'selected' : ''}>0 (Không HT)</option>
          </select>
        </td>
        <td class="cell-editable">
          <select class="select-grade-d form-control text-center">
            <option value="100" ${rowData && rowData.d == 100 ? 'selected' : ''}>100 (Chấp hành tốt)</option>
            <option value="95" ${rowData && rowData.d == 95 ? 'selected' : ''}>95 (Hạn chế nhỏ)</option>
            <option value="85" ${rowData && rowData.d == 85 ? 'selected' : ''}>85 (Cần nhắc nhở)</option>
            <option value="70" ${rowData && rowData.d == 70 ? 'selected' : ''}>70 (Vi phạm)</option>
            <option value="0" ${rowData && rowData.d == 0 ? 'selected' : ''}>0 (Không đạt)</option>
          </select>
        </td>
        <td class="text-center">
          <button class="btn-delete-row" style="background:none; border:none; color:#dc2626; cursor:pointer;" title="Xóa dòng này">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </td>
      `;

      tbodyForm02.appendChild(tr);

      const selectJob = tr.querySelector('.select-job');
      const selectAxis = tr.querySelector('.select-axis');
      const inputTitle = tr.querySelector('.input-title');
      const inputHs = tr.querySelector('.input-hs');
      const inputEvidence = tr.querySelector('.input-evidence');

      selectJob.addEventListener('change', (e) => {
        const code = e.target.value;
        if (code === 'CUSTOM') {
          if (!inputTitle.value) inputTitle.value = 'Nhiệm vụ đột xuất / bổ sung ngoài danh mục';
        } else if (code) {
          const jobItem = pos.jobs.find(j => j.code === code);
          if (jobItem) {
            selectAxis.value = jobItem.axisId;
            inputTitle.value = jobItem.title;
            inputHs.value = jobItem.coeff.toFixed(1);
            if (inputEvidence) {
              inputEvidence.value = jobItem.output ? `Hoàn thành sản phẩm ${jobItem.output}` : 'Đã hoàn thành sản phẩm/kế hoạch được duyệt.';
            }
          }
        }
        recalculateAll();
      });

      tr.querySelectorAll('input, select').forEach(input => {
        input.addEventListener('input', recalculateAll);
        input.addEventListener('change', recalculateAll);
      });

      tr.querySelector('.btn-delete-row').addEventListener('click', () => {
        tr.remove();
        updateRowNumbers();
        recalculateAll();
      });

      if (rowData && rowData.code && rowData.code !== 'CUSTOM') {
        const jobItem = pos.jobs.find(j => j.code === rowData.code);
        if (jobItem) {
          selectAxis.value = jobItem.axisId;
          inputHs.value = jobItem.coeff.toFixed(1);
        }
      }

      if (!rowData) {
        try {
          tr.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } catch (e) {}
      }

      recalculateAll();
    } catch (err) {
      console.error("Error in addRowForm02:", err);
    }
  }

  function updateRowNumbers() {
    const rows = tbodyForm02.querySelectorAll('tr');
    rows.forEach((tr, idx) => {
      tr.querySelector('.row-stt').textContent = idx + 1;
    });
  }

  // --------------------------------------------------------------------------
  // 5. SAMPLE DATA GENERATOR
  // --------------------------------------------------------------------------
  btnLoadSample.addEventListener('click', () => loadSampleData());

  function loadSampleData() {
    const pos = getPosData(currentPosId);
    if (!pos || !pos.jobs.length) return;

    tbodyForm02.innerHTML = '';

    const sampleJobs = pos.jobs.slice(0, 10);
    sampleJobs.forEach((job, idx) => {
      addRowForm02({
        code: job.code,
        axisId: job.axisId,
        title: job.title,
        slGiao: (idx % 3 === 0) ? 2 : 1,
        hs: job.coeff,
        tyTrong: 100,
        deadline: '30/06/2026',
        evidence: `Hoàn thành sản phẩm ${job.output || 'theo quy định'}.`,
        slHt: (idx === 2) ? 0.8 : 1,
        b: (idx === 1) ? 95 : 100,
        c: (idx === 2) ? 85 : 100,
        d: 100
      });
    });

    recalculateAll();
  }

  // --------------------------------------------------------------------------
  // 6. MAIN RECALCULATION ENGINE (6 AXES & INDEX E)
  // --------------------------------------------------------------------------
  selectECause.addEventListener('change', recalculateAll);

  function recalculateAll() {
    const pos = getPosData(currentPosId);
    if (!pos) return;

    const rows = tbodyForm02.querySelectorAll('tr');

    const axisData = {
      1: { klGiao: 0, klHt: 0, sumB: 0, sumC: 0, sumD: 0, count: 0 },
      2: { klGiao: 0, klHt: 0, sumB: 0, sumC: 0, sumD: 0, count: 0 },
      3: { klGiao: 0, klHt: 0, sumB: 0, sumC: 0, sumD: 0, count: 0 },
      4: { klGiao: 0, klHt: 0, sumB: 0, sumC: 0, sumD: 0, count: 0 },
      5: { klGiao: 0, klHt: 0, sumB: 0, sumC: 0, sumD: 0, count: 0 },
      6: { klGiao: 0, klHt: 0, sumB: 0, sumC: 0, sumD: 0, count: 0 }
    };

    let totalTaskCount = 0;
    let totalKlGiao = 0;
    let totalKlHt = 0;

    rows.forEach(tr => {
      const selectJob = tr.querySelector('.select-job');
      const inputTitle = tr.querySelector('.input-title');
      const code = selectJob ? selectJob.value : '';
      const title = inputTitle ? inputTitle.value.trim() : '';

      // Count and calculate if either a job code is selected OR a title is filled (or if user selected custom)
      if (!code && !title) return;

      totalTaskCount++;

      const selectAxis = tr.querySelector('.select-axis');
      const axisId = selectAxis ? (parseInt(selectAxis.value) || 1) : 1;
      const slGiao = parseFloat(tr.querySelector('.input-sl-giao').value) || 0;
      const inputHs = tr.querySelector('.input-hs');
      const hs = inputHs ? (parseFloat(inputHs.value) || 1.0) : 1.0;
      const tyTrong = (parseFloat(tr.querySelector('.input-ty-trong').value) || 100) / 100;
      const slHt = parseFloat(tr.querySelector('.input-sl-ht').value) || 0;

      const gradeB = parseFloat(tr.querySelector('.select-grade-b').value) || 100;
      const gradeC = parseFloat(tr.querySelector('.select-grade-c').value) || 100;
      const gradeD = parseFloat(tr.querySelector('.select-grade-d').value) || 100;

      const klGiao = slGiao * hs * tyTrong;
      const klHt = slHt * hs * tyTrong;

      tr.querySelector('.cell-kl-giao').textContent = klGiao.toFixed(2);
      tr.querySelector('.cell-kl-ht').textContent = klHt.toFixed(2);

      totalKlGiao += klGiao;
      totalKlHt += klHt;

      if (axisData[axisId]) {
        axisData[axisId].klGiao += klGiao;
        axisData[axisId].klHt += klHt;
        axisData[axisId].sumB += gradeB * klGiao;
        axisData[axisId].sumC += gradeC * klGiao;
        axisData[axisId].sumD += gradeD * klGiao;
        axisData[axisId].count++;
      }
    });

    document.getElementById('statTaskCount').textContent = totalTaskCount;
    document.getElementById('statTotalAssignedVol').textContent = totalKlGiao.toFixed(2);
    document.getElementById('statTotalCompletedVol').textContent = totalKlHt.toFixed(2);

    tbodyForm03.innerHTML = '';

    let sumMaxPoints = 0;
    let sumFinalPoints = 0;
    let totalWeightedA = 0;
    let totalWeightedB = 0;
    let totalWeightedC = 0;
    let totalWeightedD = 0;
    let totalWeightedKpi = 0;

    pos.axes.forEach(axis => {
      const data = axisData[axis.id];

      const klGiao = data ? data.klGiao : 0;
      const klHt = data ? data.klHt : 0;

      const valA = klGiao > 0 ? Math.min(100, (klHt / klGiao) * 100) : (klHt > 0 ? 100 : 0);
      const valB = klGiao > 0 ? (data.sumB / klGiao) : 100;
      const valC = klGiao > 0 ? (data.sumC / klGiao) : 100;
      const valD = klGiao > 0 ? (data.sumD / klGiao) : 100;

      const kpiBasic = (valA + valB + valC + valD) / 4;
      const axisTaskCount = data ? data.count : 0;
      const axisMaxPoints = totalTaskCount > 0 ? (axisTaskCount / totalTaskCount) * 70.0 : 0.0;
      const axisPoints = (kpiBasic / 100) * axisMaxPoints;

      sumMaxPoints += axisMaxPoints;
      sumFinalPoints += axisPoints;

      totalWeightedA += valA * axis.maxPoints;
      totalWeightedB += valB * axis.maxPoints;
      totalWeightedC += valC * axis.maxPoints;
      totalWeightedD += valD * axis.maxPoints;
      totalWeightedKpi += kpiBasic * axis.maxPoints;

      const isFocus = AI_POSITION_INSIGHTS[currentPosId] && AI_POSITION_INSIGHTS[currentPosId].axes.includes(axis.id);
      const focusBadgeHtml = isFocus ? ` <span class="badge-gold-sm"><i class="fa-solid fa-crown"></i> Trọng tâm AI</span>` : '';

      const tr = document.createElement('tr');
      if (isFocus) tr.style.backgroundColor = '#fffbeb';
      tr.innerHTML = `
        <td class="text-center font-bold">${axis.id}</td>
        <td>${axis.name}${focusBadgeHtml}</td>
        <td class="text-center">${klGiao.toFixed(2)}</td>
        <td class="text-center">${klHt.toFixed(2)}</td>
        <td class="text-center">${valA.toFixed(1)}%</td>
        <td class="text-center">${valB.toFixed(1)}%</td>
        <td class="text-center">${valC.toFixed(1)}%</td>
        <td class="text-center">${valD.toFixed(1)}%</td>
        <td class="text-center font-bold" style="color:#2563eb;">${kpiBasic.toFixed(2)}</td>
        <td class="text-center">${axisMaxPoints.toFixed(1)}</td>
        <td class="text-center font-bold" style="color:#059669;">${axisPoints.toFixed(2)}</td>
      `;
      tbodyForm03.appendChild(tr);
    });

    let totalSumB = 0;
    let totalSumC = 0;
    let totalSumD = 0;
    for (let i = 1; i <= 6; i++) {
      totalSumB += axisData[i].sumB;
      totalSumC += axisData[i].sumC;
      totalSumD += axisData[i].sumD;
    }
    const avgA = totalKlGiao > 0 ? Math.min(100, (totalKlHt / totalKlGiao) * 100) : 0;
    const avgB = totalKlGiao > 0 ? Math.min(120, totalSumB / totalKlGiao) : 100;
    const avgC = totalKlGiao > 0 ? Math.min(120, totalSumC / totalKlGiao) : 100;
    const avgD = totalKlGiao > 0 ? Math.min(100, totalSumD / totalKlGiao) : 100;
    const avgKpi = (avgA + avgB + avgC + avgD) / 4;

    document.getElementById('sumKlGiao').textContent = totalKlGiao.toFixed(2);
    document.getElementById('sumKlHt').textContent = totalKlHt.toFixed(2);
    document.getElementById('avgA').textContent = avgA.toFixed(1) + '%';
    document.getElementById('avgB').textContent = avgB.toFixed(1) + '%';
    document.getElementById('avgC').textContent = avgC.toFixed(1) + '%';
    document.getElementById('avgD').textContent = avgD.toFixed(1) + '%';
    document.getElementById('avgKpiBasic').textContent = avgKpi.toFixed(2);
    document.getElementById('sumMaxPoints').textContent = sumMaxPoints.toFixed(1);
    document.getElementById('sumFinalPoints').textContent = sumFinalPoints.toFixed(2);

    // ------------------------------------------------------------------------
    // VOLUME CONTROL INDEX E CALCULATIONS
    // ------------------------------------------------------------------------
    const standardVol = pos.standardVolume;
    const indexE = standardVol > 0 ? (totalKlHt / standardVol) * 100 : 0;

    document.getElementById('valE_TotalKlHt').textContent = totalKlHt.toFixed(2);
    document.getElementById('valE_Percent').textContent = indexE.toFixed(1) + '%';

    let eLevelText = 'Đạt/vượt chuẩn';
    let eBadgeClass = 'badge-excellent';
    let eCapPoints = 70.0;

    if (indexE >= 100) {
      eLevelText = 'Đạt / Vượt chuẩn';
      eBadgeClass = 'badge-excellent';
      eCapPoints = 70.0;
    } else if (indexE >= 80) {
      eLevelText = 'Cơ bản đạt chuẩn';
      eBadgeClass = 'badge-good';
      eCapPoints = 67.0;
    } else if (indexE >= 60) {
      eLevelText = 'Khối lượng thấp';
      eBadgeClass = 'badge-fair';
      eCapPoints = 63.0;
    } else {
      eLevelText = 'Khối lượng rất thấp';
      eBadgeClass = 'badge-poor';
      eCapPoints = 58.0;
    }

    const valELevelEl = document.getElementById('valE_Level');
    valELevelEl.innerHTML = `<span class="badge ${eBadgeClass}">${eLevelText}</span>`;
    document.getElementById('valE_Cap').textContent = eCapPoints.toFixed(1) + ' điểm';

    const cause = selectECause.value;
    let finalScoreAfterE = sumFinalPoints;
    if (cause === 'Chủ quan' && indexE < 100) {
      finalScoreAfterE = Math.min(sumFinalPoints, eCapPoints);
    }

    document.getElementById('valE_FinalScore').textContent = `${finalScoreAfterE.toFixed(2)} / ${sumMaxPoints.toFixed(1)}`;

    // Final Rating Classification according to QĐ 366/399/507
    let finalRating = 'HOÀN THÀNH XUẤT SẮC NHIỆM VỤ';
    let ratingBadgeClass = 'badge-excellent';

    const percentScore = (finalScoreAfterE / sumMaxPoints) * 100;

    if (percentScore >= 90) {
      finalRating = 'HOÀN THÀNH XUẤT SẮC NHIỆM VỤ';
      ratingBadgeClass = 'badge-excellent';
      quotaNotice.style.display = 'block';
    } else if (percentScore >= 80) {
      finalRating = 'HOÀN THÀNH TỐT NHIỆM VỤ';
      ratingBadgeClass = 'badge-good';
      quotaNotice.style.display = 'none';
    } else if (percentScore >= 60) {
      finalRating = 'HOÀN THÀNH NHIỆM VỤ';
      ratingBadgeClass = 'badge-fair';
      quotaNotice.style.display = 'none';
    } else {
      finalRating = 'KHÔNG HOÀN THÀNH NHIỆM VỤ';
      ratingBadgeClass = 'badge-poor';
      quotaNotice.style.display = 'none';
    }

    const badgeEl = document.getElementById('finalRatingBadge');
    badgeEl.className = `badge ${ratingBadgeClass}`;
    badgeEl.textContent = `XẾP LOẠI: ${finalRating} (${finalScoreAfterE.toFixed(1)} điểm)`;

    document.getElementById('gaugeLabel').textContent = `Chỉ số E: ${indexE.toFixed(1)}% (${eLevelText})`;

    updateCharts();
  }

  // --------------------------------------------------------------------------
  // 7. CHART.JS INTEGRATION (RADAR 6 AXES, BAR A/B/C/D & GAUGE E)
  // --------------------------------------------------------------------------
  function initCharts() {
    const ctxRadar = document.getElementById('chartRadar6Axes').getContext('2d');
    chartRadar = new Chart(ctxRadar, {
      type: 'radar',
      data: {
        labels: ['Trục 1', 'Trục 2', 'Trục 3', 'Trục 4', 'Trục 5', 'Trục 6'],
        datasets: [{
          label: 'KPI Cơ Bản (100%)',
          data: [0, 0, 0, 0, 0, 0],
          backgroundColor: 'rgba(183, 28, 28, 0.25)',
          borderColor: '#b71c1c',
          borderWidth: 2.5,
          pointBackgroundColor: '#800000',
          pointBorderColor: '#ffd700',
          pointRadius: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          r: { min: 0, max: 100, ticks: { stepSize: 20 } }
        }
      }
    });

    const ctxBar = document.getElementById('chartBarABCD').getContext('2d');
    chartBar = new Chart(ctxBar, {
      type: 'bar',
      data: {
        labels: ['Trục 1', 'Trục 2', 'Trục 3', 'Trục 4', 'Trục 5', 'Trục 6'],
        datasets: [
          { label: 'A (Khối lượng)', data: [0,0,0,0,0,0], backgroundColor: '#1d4ed8' },
          { label: 'B (Chất lượng)', data: [0,0,0,0,0,0], backgroundColor: '#15803d' },
          { label: 'C (Tiến độ)', data: [0,0,0,0,0,0], backgroundColor: '#d97706' },
          { label: 'D (Thái độ công vụ)', data: [0,0,0,0,0,0], backgroundColor: '#b71c1c' }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: { min: 0, max: 100 }
        }
      }
    });

    const ctxGauge = document.getElementById('chartGaugeE').getContext('2d');
    chartGauge = new Chart(ctxGauge, {
      type: 'doughnut',
      data: {
        labels: ['Đạt', 'Còn lại'],
        datasets: [{
          data: [0, 100],
          backgroundColor: ['#059669', '#e2e8f0'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        rotation: -90,
        circumference: 180,
        cutout: '75%',
        plugins: {
          legend: { display: false },
          tooltip: { enabled: false }
        }
      }
    });
  }

  function updateCharts() {
    if (!chartRadar || !chartBar || !chartGauge) return;

    const kpiValues = [];
    const aValues = [];
    const bValues = [];
    const cValues = [];
    const dValues = [];

    const rows = tbodyForm03.querySelectorAll('tr');
    rows.forEach(tr => {
      const tds = tr.querySelectorAll('td');
      if (tds.length >= 9) {
        aValues.push(parseFloat(tds[4].textContent) || 0);
        bValues.push(parseFloat(tds[5].textContent) || 0);
        cValues.push(parseFloat(tds[6].textContent) || 0);
        dValues.push(parseFloat(tds[7].textContent) || 0);
        kpiValues.push(parseFloat(tds[8].textContent) || 0);
      }
    });

    chartRadar.data.datasets[0].data = kpiValues;
    chartRadar.update();

    chartBar.data.datasets[0].data = aValues;
    chartBar.data.datasets[1].data = bValues;
    chartBar.data.datasets[2].data = cValues;
    chartBar.data.datasets[3].data = dValues;
    chartBar.update();

    const percentEText = document.getElementById('valE_Percent').textContent;
    const indexE = parseFloat(percentEText) || 0;
    const gaugeValue = Math.min(100, indexE);

    chartGauge.data.datasets[0].data = [gaugeValue, 100 - gaugeValue];
    chartGauge.data.datasets[0].backgroundColor = indexE >= 100 ? '#059669' : (indexE >= 80 ? '#0284c7' : '#d97706');
    chartGauge.update();
  }

  // --------------------------------------------------------------------------
  // 8. EXPORT TO EXCEL & PRINT REPORT
  // --------------------------------------------------------------------------
  btnExportExcel.addEventListener('click', () => exportExcel());
  btnPrint.addEventListener('click', () => window.print());

  function exportExcel() {
    if (typeof XLSX === 'undefined') {
      alert("Thư viện XLSX chưa tải hoàn tất, vui lòng kiểm tra kết nối mạng!");
      return;
    }

    const pos = getPosData(currentPosId);
    const staffName = document.getElementById('staffName').value || 'CanBo';
    const evalPeriod = document.getElementById('evalPeriod').value || 'Q2_2026';

    const wb = XLSX.utils.book_new();

    const table02 = document.getElementById('tableForm02');
    const ws02 = XLSX.utils.table_to_sheet(table02);
    XLSX.utils.book_append_sheet(wb, ws02, "02_Giao_viec_KPI");

    const table03 = document.getElementById('tableForm03');
    const ws03 = XLSX.utils.table_to_sheet(table03);
    XLSX.utils.book_append_sheet(wb, ws03, "03_Tong_hop_KPI_6_Truc");

    const fileName = `KPI_CapXa_${pos.posId}_${staffName.replace(/\s+/g, '_')}_${evalPeriod}.xlsx`;
    XLSX.writeFile(wb, fileName);
  }

});
