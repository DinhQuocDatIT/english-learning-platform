import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChartPie,
  faSpinner,
  faRobot,
  faMessage,
  faPenNib,
} from "@fortawesome/free-solid-svg-icons";
import { toast } from "react-toastify";
import aiUsageService from "../../services/aiUsageService";
import styles from "./CostBreakdownSection.module.css";

const FEATURE_LABELS = {
  PRACTICE: "Luyện tập AI (Luyện dịch)",
  CONVERSATION: "Giao tiếp AI (Chat)",
};

const getFeatureIcon = (feature) => {
  if (feature === "PRACTICE") return faPenNib;
  if (feature === "CONVERSATION") return faMessage;
  return faRobot;
};

const formatVND = (amount) => {
  if (!amount || Number(amount) === 0) return "0₫";
  const vnd = Number(amount) * 25000;
  return vnd >= 1000 ? `${Math.round(vnd / 1000)}k₫` : `${Math.round(vnd)}₫`;
};

const formatUSD = (amount) => {
  if (!amount || Number(amount) === 0) return "$0";
  return `$${Number(amount).toFixed(4)}`;
};

const formatNumber = (num) => {
  if (num === undefined || num === null) return "0";
  return Number(num).toLocaleString("vi-VN");
};

function CostBreakdownSection({ fromDate, toDate }) {
  const [featureData, setFeatureData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (fromDate && toDate) {
      fetchCostData();
    }
  }, [fromDate, toDate]);

  const fetchCostData = async () => {
    try {
      setLoading(true);
      const params = { from: fromDate, to: toDate };
      const featureRes = await aiUsageService.getCostByFeature(params);
      setFeatureData(featureRes?.data?.data || []);
    } catch (error) {
      console.error("Lỗi lấy dữ liệu phân tích chi phí:", error);
      toast.error("Không thể tải dữ liệu phân tích chi phí.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className={styles.card}>
        <div className={styles.loadingContainer}>
          <FontAwesomeIcon
            icon={faSpinner}
            spin
            className={styles.loadingIcon}
          />
          <span>Đang tải...</span>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <div className={styles.sectionHeader}>
        <div className={styles.headerIconBox}>
          <FontAwesomeIcon icon={faChartPie} />
        </div>
        <div>
          <h3 className={styles.sectionTitle}>Chi phí theo Chức năng</h3>
          <p className={styles.sectionSubtitle}>
            Tính năng 
          </p>
        </div>
      </div>

      <div className={styles.featureCards}>
        {featureData.length === 0 ? (
          <p className={styles.emptyText}>Chưa có dữ liệu chi phí.</p>
        ) : (
          featureData.map((item) => (
            <div key={item.feature} className={styles.featureCard}>
              <div className={styles.cardTop}>
                <div className={styles.featureName}>
                  <span className={styles.iconSmall}>
                    <FontAwesomeIcon icon={getFeatureIcon(item.feature)} />
                  </span>
                  {FEATURE_LABELS[item.feature] || item.feature}
                </div>
                <div className={styles.featureCost}>
                  {formatVND(item.estimatedCost)}
                  <span className={styles.costSubText}>
                    {formatUSD(item.estimatedCost)}
                  </span>
                </div>
              </div>

              <div className={styles.progressWrapper}>
                <div className={styles.progressBar}>
                  <div
                    className={styles.progressFill}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
                <span className={styles.progressText}>{item.percentage}%</span>
              </div>

              <div className={styles.cardBottom}>
                <span>
                  <b>{item.requestCount}</b> requests
                </span>
                <span>
                  <b>{formatNumber(item.totalTokens)}</b> tokens
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default CostBreakdownSection;
