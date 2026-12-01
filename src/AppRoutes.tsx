import { Routes, Route } from "react-router-dom";
import { lazy } from "react";
import Index from "./pages/Index";
import SiteFrame from "./components/SiteFrame";
const ContentSuiteInCloud = lazy(() => import("./pages/ContentSuiteInCloud"));
const ContentSuiteInSAP = lazy(() => import("./pages/ContentSuiteInSAP"));
const DataVolumeManagement = lazy(() => import("./pages/DataVolumeManagement"));
const ArchiveAutomation = lazy(() => import("./pages/ArchiveAutomation"));
const Monitoring = lazy(() => import("./pages/Monitoring"));
const DataVolumeAnalysis = lazy(() => import("./pages/DataVolumeAnalysis"));
const ArchiveDataRetrieval = lazy(() => import("./pages/ArchiveDataRetrieval"));
const ArchivePlatform = lazy(() => import("./pages/ArchivePlatform"));
const DataArchivingSolutions = lazy(() => import("./pages/DataArchivingSolutions"));
const S4HANAMigration = lazy(() => import("./pages/S4HANAMigration"));
const DAaaS = lazy(() => import("./pages/DAaaS"));
const Consulting = lazy(() => import("./pages/Consulting"));
const DataGovernance = lazy(() => import("./pages/DataGovernance"));
const DataMasking = lazy(() => import("./pages/DataMasking"));
const DataPurgingDisposition = lazy(() => import("./pages/DataPurgingDisposition"));
const DataCarveOut = lazy(() => import("./pages/DataCarveOut"));
const DocumentAutomation = lazy(() => import("./pages/DocumentAutomation"));
const LegacySystemDecommissioning = lazy(() => import("./pages/LegacySystemDecommissioning"));
const NeevContentSuite = lazy(() => import("./pages/NeevContentSuite"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Careers = lazy(() => import("./pages/Careers"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogCategory = lazy(() => import("./pages/BlogCategory"));
const BlogTag = lazy(() => import("./pages/BlogTag"));

const BlogPost_MongoDbLocalNyc2026 = lazy(() => import("./pages/blog/BlogPost_MongoDbLocalNyc2026"));
const BlogPost_GreenfieldArchiving = lazy(() => import("./pages/blog/BlogPost_GreenfieldArchiving"));
const BlogPost_IntegratingSapDataAcrossTiers = lazy(() => import("./pages/blog/BlogPost_IntegratingSapDataAcrossTiers"));
const BlogPost_2026DataAiTrends = lazy(() => import("./pages/blog/BlogPost_2026DataAiTrends"));
const BlogPost_MiddlewareFreeArchives = lazy(() => import("./pages/blog/BlogPost_MiddlewareFreeArchives"));
const BlogPost_TechConnectTechEd = lazy(() => import("./pages/blog/BlogPost_TechConnectTechEd"));
const BlogPost_BrownfieldArchiving = lazy(() => import("./pages/blog/BlogPost_BrownfieldArchiving"));
const BlogPost_MongoDbLocalNyc2025 = lazy(() => import("./pages/blog/BlogPost_MongoDbLocalNyc2025"));
const BlogPost_ArchiveAutomationTco = lazy(() => import("./pages/blog/BlogPost_ArchiveAutomationTco"));
const BlogPost_AdkFiles = lazy(() => import("./pages/blog/BlogPost_AdkFiles"));
const BlogPost_S4hanaMigrationsStall = lazy(() => import("./pages/blog/BlogPost_S4hanaMigrationsStall"));
const BlogPost_CloudVsOnPremArchiving = lazy(() => import("./pages/blog/BlogPost_CloudVsOnPremArchiving"));
const BlogPost_DataMgmtChallenges = lazy(() => import("./pages/blog/BlogPost_DataMgmtChallenges"));
const BlogPost_OptimizeSapStorage = lazy(() => import("./pages/blog/BlogPost_OptimizeSapStorage"));
const BlogPost_SapDataGovernance = lazy(() => import("./pages/blog/BlogPost_SapDataGovernance"));
const BlogPost_IndustryLifecycle = lazy(() => import("./pages/blog/BlogPost_IndustryLifecycle"));
const BlogPost_DvmOperationalEfficiency = lazy(() => import("./pages/blog/BlogPost_DvmOperationalEfficiency"));
const BlogPost_S4hanaMistakes = lazy(() => import("./pages/blog/BlogPost_S4hanaMistakes"));
const BlogPost_LegacyDecommissioning = lazy(() => import("./pages/blog/BlogPost_LegacyDecommissioning"));
const BlogPost_AsugTechConnect2024 = lazy(() => import("./pages/blog/BlogPost_AsugTechConnect2024"));
const BlogPost_DocumentWorkflowAutomation = lazy(() => import("./pages/blog/BlogPost_DocumentWorkflowAutomation"));
const BlogPost_GlobalDataProtection = lazy(() => import("./pages/blog/BlogPost_GlobalDataProtection"));
const BlogPost_DataRetentionGoldilocks = lazy(() => import("./pages/blog/BlogPost_DataRetentionGoldilocks"));
const BlogPost_OptimizingS4hanaArchiving = lazy(() => import("./pages/blog/BlogPost_OptimizingS4hanaArchiving"));
const BlogPost_ReportsKpiMonitors = lazy(() => import("./pages/blog/BlogPost_ReportsKpiMonitors"));
const BlogPost_ArchivingForCompliance = lazy(() => import("./pages/blog/BlogPost_ArchivingForCompliance"));
const BlogPost_SapArchiveAutomationStrategies = lazy(() => import("./pages/blog/BlogPost_SapArchiveAutomationStrategies"));
const BlogPost_RoleOfArchivingS4hana = lazy(() => import("./pages/blog/BlogPost_RoleOfArchivingS4hana"));
const BlogPost_EffectiveDataArchiving = lazy(() => import("./pages/blog/BlogPost_EffectiveDataArchiving"));
const BlogPost_TransitioningEccS4hana = lazy(() => import("./pages/blog/BlogPost_TransitioningEccS4hana"));
const BlogPost_DataComplianceComponents = lazy(() => import("./pages/blog/BlogPost_DataComplianceComponents"));
const BlogPost_MongoDbNycInsights = lazy(() => import("./pages/blog/BlogPost_MongoDbNycInsights"));
const BlogPost_SapS4hanaCloudCertified = lazy(() => import("./pages/blog/BlogPost_SapS4hanaCloudCertified"));
const News = lazy(() => import("./pages/News"));
const NewsPost_DualS4HanaCloudCert = lazy(() => import("./pages/news/NewsPost_DualS4HanaCloudCert"));
const NewsPost_ContentSuiteCloudSapStore = lazy(() => import("./pages/news/NewsPost_ContentSuiteCloudSapStore"));
const NewsPost_Archive360Partnership = lazy(() => import("./pages/news/NewsPost_Archive360Partnership"));
const NewsPost_CleanCoreCert = lazy(() => import("./pages/news/NewsPost_CleanCoreCert"));
const NewsPost_AsugMembership = lazy(() => import("./pages/news/NewsPost_AsugMembership"));
const NewsPost_Soc2 = lazy(() => import("./pages/news/NewsPost_Soc2"));
const NewsPost_Iso27001 = lazy(() => import("./pages/news/NewsPost_Iso27001"));
const NewsPost_Sapphire2024Recap = lazy(() => import("./pages/news/NewsPost_Sapphire2024Recap"));
const NewsPost_SerralaCorestoneNeev = lazy(() => import("./pages/news/NewsPost_SerralaCorestoneNeev"));
const CaseStudies = lazy(() => import("./pages/CaseStudies"));
const CaseStudy_S4HanaBottling = lazy(() => import("./pages/case-studies/CaseStudy_S4HanaBottling"));
const CaseStudy_Terrapure = lazy(() => import("./pages/case-studies/CaseStudy_Terrapure"));
const CaseStudy_SapCloudArchiving = lazy(() => import("./pages/case-studies/CaseStudy_SapCloudArchiving"));
const CaseStudy_RetailDvm = lazy(() => import("./pages/case-studies/CaseStudy_RetailDvm"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const NotFound = lazy(() => import("./pages/NotFound"));

const AppRoutes = () => (
        <SiteFrame><Routes>
          <Route path="/" element={<Index />} />
          <Route path="/content-suite-in-cloud" element={<ContentSuiteInCloud />} />
          <Route path="/content-suite-in-sap" element={<ContentSuiteInSAP />} />
          <Route path="/data-volume-management-sap" element={<DataVolumeManagement />} />
          <Route path="/archive-automation" element={<ArchiveAutomation />} />
          <Route path="/data-volume-management/monitoring" element={<Monitoring />} />
          <Route path="/data-volume-management/data-volume-analysis" element={<DataVolumeAnalysis />} />
          <Route path="/sap-retrieve-archive-data" element={<ArchiveDataRetrieval />} />
          <Route path="/archive-platform" element={<ArchivePlatform />} />
          <Route path="/data-archiving-solutions" element={<DataArchivingSolutions />} />
          <Route path="/s4-hana-migration" element={<S4HANAMigration />} />
          <Route path="/daaas" element={<DAaaS />} />
          <Route path="/consulting" element={<Consulting />} />
          <Route path="/data-governance-compliance" element={<DataGovernance />} />
          <Route path="/data-masking-sap-ecc-sap-hana" element={<DataMasking />} />
          <Route path="/data-purging-disposition" element={<DataPurgingDisposition />} />
          <Route path="/data-carve-out" element={<DataCarveOut />} />
          <Route path="/document-automation-solution" element={<DocumentAutomation />} />
          <Route path="/decommissioning-legacy-systems" element={<LegacySystemDecommissioning />} />
          <Route path="/neev-content-suite" element={<NeevContentSuite />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/category/:slug" element={<BlogCategory />} />
          <Route path="/blog/tag/:slug" element={<BlogTag />} />

          <Route path="/blog/mongodb-local-nyc-2026-beyond-the-ai-demo" element={<BlogPost_MongoDbLocalNyc2026 />} />
          <Route path="/blog/cost-of-delaying-archiving-greenfield-s4hana-implementation" element={<BlogPost_GreenfieldArchiving />} />
          <Route path="/blog/integrating-sap-data-across-tiers-other-enterprise-systems" element={<BlogPost_IntegratingSapDataAcrossTiers />} />
          <Route path="/blog/2026-data-ai-trends-you-can-act-on" element={<BlogPost_2026DataAiTrends />} />
          <Route path="/blog/how-to-manage-sap-archived-data-and-documents-without-complex-middleware" element={<BlogPost_MiddlewareFreeArchives />} />
          <Route path="/blog/tech-connect-teched-next-era-of-data-and-ai" element={<BlogPost_TechConnectTechEd />} />
          <Route path="/blog/hidden-cost-delaying-sap-archiving-s-4hana-migration-brownfield" element={<BlogPost_BrownfieldArchiving />} />
          <Route path="/blog/mongodb-local-nyc-2025-practical-notes-for-enterprise-archiving-ai-content-suite-in-cloud" element={<BlogPost_MongoDbLocalNyc2025 />} />
          <Route path="/blog/archive-automation-sap-reduces-tco-enhances-compliance" element={<BlogPost_ArchiveAutomationTco />} />
          <Route path="/blog/sap-adk-files-role-data-archiving" element={<BlogPost_AdkFiles />} />
          <Route path="/blog/why-sap-s-4hana-migrations-stall-remove-roadblocks" element={<BlogPost_S4hanaMigrationsStall />} />
          <Route path="/blog/choosing-between-cloud-and-on-premise-archiving-sap" element={<BlogPost_CloudVsOnPremArchiving />} />
          <Route path="/blog/data-management-challenges-sap-how-to-overcome" element={<BlogPost_DataMgmtChallenges />} />
          <Route path="/blog/optimize-sap-data-storage-for-performance-efficiency" element={<BlogPost_OptimizeSapStorage />} />
          <Route path="/blog/best-practices-sap-data-governance" element={<BlogPost_SapDataGovernance />} />
          <Route path="/blog/industry-specific-data-lifecycle-strategies" element={<BlogPost_IndustryLifecycle />} />
          <Route path="/blog/how-data-volume-management-drives-operational-efficiency-sap" element={<BlogPost_DvmOperationalEfficiency />} />
          <Route path="/blog/5-mistakes-companies-make-s4hana-migrations" element={<BlogPost_S4hanaMistakes />} />
          <Route path="/blog/legacy-system-decommissioning-retiring-systems" element={<BlogPost_LegacyDecommissioning />} />
          
          <Route path="/blog/reflections-from-asug-tech-connect-2024" element={<BlogPost_AsugTechConnect2024 />} />
          <Route path="/blog/transforming-document-workflow-automation" element={<BlogPost_DocumentWorkflowAutomation />} />
          <Route path="/blog/ensuring-compliance-global-data-protection-laws" element={<BlogPost_GlobalDataProtection />} />
          <Route path="/blog/data-retention-striking-the-goldilocks-zone-between-compliance-and-accessibility" element={<BlogPost_DataRetentionGoldilocks />} />
          <Route path="/blog/optimizing-your-s-4hana-journey-the-crucial-role-of-data-archiving" element={<BlogPost_OptimizingS4hanaArchiving />} />
          <Route path="/blog/the-power-of-reports-and-kpi-monitors-to-maximize-data-archiving-efficiency" element={<BlogPost_ReportsKpiMonitors />} />
          <Route path="/blog/archiving-for-compliance-meeting-regulatory-demands" element={<BlogPost_ArchivingForCompliance />} />
          <Route path="/blog/effective-strategies-data-archiving-automation-sap" element={<BlogPost_SapArchiveAutomationStrategies />} />
          <Route path="/blog/role-of-data-archiving-in-s4hana-journey" element={<BlogPost_RoleOfArchivingS4hana />} />
          <Route path="/blog/effective-strategies-for-data-archiving" element={<BlogPost_EffectiveDataArchiving />} />
          <Route path="/blog/transitioning-sap-ecc-to-s4hana" element={<BlogPost_TransitioningEccS4hana />} />
          <Route path="/blog/understanding-data-compliance-components" element={<BlogPost_DataComplianceComponents />} />
          <Route path="/blog/enterprise-data-document-management-insights-from-mongodb-nyc-conference" element={<BlogPost_MongoDbNycInsights />} />
          <Route path="/blog/sap-s4hana-cloud-certified-content-management-solution" element={<BlogPost_SapS4hanaCloudCertified />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/neev-data-achieves-dual-sap-s-4hana-cloud-certification-for-content-suite" element={<NewsPost_DualS4HanaCloudCert />} />
          <Route path="/news/neev-content-suite-in-cloud-now-available-on-sap-store" element={<NewsPost_ContentSuiteCloudSapStore />} />
          <Route path="/news/neevdata-archive360-partnership-breakthrough-in-governing-operational-and-legacy-erp" element={<NewsPost_Archive360Partnership />} />
          <Route path="/news/neev-content-suite-in-cloud-earns-sap-certification-for-clean-core-with-sap-s-4hana-cloud" element={<NewsPost_CleanCoreCert />} />
          <Route path="/news/a-commitment-to-innovation" element={<NewsPost_AsugMembership />} />
          <Route path="/news/neev-secures-soc-2-type-2-certification" element={<NewsPost_Soc2 />} />
          <Route path="/news/neev-and-eba-achieve-iso-certification" element={<NewsPost_Iso27001 />} />
          <Route path="/news/recap-sap-partner-connect-sap-sapphire-2024" element={<NewsPost_Sapphire2024Recap />} />
          <Route path="/news/serrala-consolidates-its-corestone-product-portfolio-new-company-neev" element={<NewsPost_SerralaCorestoneNeev />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/case-studies/streamlining-s4hana-migration-large-beverage-bottling-company" element={<CaseStudy_S4HanaBottling />} />
          <Route path="/case-studies/how-terrapure-transformed-its-content-management" element={<CaseStudy_Terrapure />} />
          <Route path="/case-studies/enhancing-sap-data-archiving-with-neevs-cloud-based-solutions" element={<CaseStudy_SapCloudArchiving />} />
          <Route path="/case-studies/from-data-overload-to-retail-triumph-effective-data-volume-management-case-study" element={<CaseStudy_RetailDvm />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes></SiteFrame>
);

export default AppRoutes;
