import { statisticType } from 'src/types/statistic';
import { documentType } from 'src/types/document';
import { annotationType, annotationsDiffType } from 'src/types/annotation';
import { problemReportType } from 'src/types/problemReport';
import { userType } from 'src/types/user';
import { preAssignationType } from 'src/types/preAssignation';
import { ressourceFilterType } from 'src/types/ressourceFilter';
import { documentImporterType, documentRouteType, documentStatusType } from 'src/types/document';

export type documentViewType = 'untreated' | 'toBeConfirmed' | 'treated' | 'publishable';

type documentRowDocumentType = {
  _id: documentType['_id'];
  creationDate: documentType['creationDate'];
  decisionDate: documentType['decisionMetadata']['date'];
  documentNumber: documentType['documentNumber'];
  jurisdiction: documentType['decisionMetadata']['jurisdiction'];
  occultationBlock: documentType['decisionMetadata']['occultationBlock'];
  appealNumber: documentType['decisionMetadata']['appealNumber'];
  chamberName: documentType['decisionMetadata']['chamberName'];
  publicationCategory: documentType['publicationCategory'];
  route: documentRouteType;
  source: documentType['source'];
  status: documentStatusType;
};

type documentRowWithUserInfoType = {
  document: documentRowDocumentType & { reviewStatus: documentType['reviewStatus'] };
  userNames: string[];
};

type documentRowWithTreatmentsSummaryType = documentRowWithUserInfoType & {
  totalTreatmentDuration: number | undefined;
  lastTreatmentDate: number | undefined;
};

/** Rows of the `documents` route for each view; the publishable view does not expose user info */
type documentRowsByViewType = {
  untreated: documentRowWithUserInfoType[];
  toBeConfirmed: documentRowWithTreatmentsSummaryType[];
  treated: (documentRowWithTreatmentsSummaryType & {
    statistic: {
      surAnnotationsCount: number | undefined;
      subAnnotationsSensitiveCount: number | undefined;
      subAnnotationsNonSensitiveCount: number | undefined;
    };
  })[];
  publishable: { document: documentRowDocumentType }[];
};

export type documentRowsType<viewT extends documentViewType> = documentRowsByViewType[viewT];

export type ApiSchema = {
  get: {
    aggregatedStatistics: {
      in: {
        ressourceFilter: ressourceFilterType;
      };
      out: {
        cumulatedValue: {
          subAnnotationsSensitiveCount: number;
          subAnnotationsNonSensitiveCount: number;
          surAnnotationsCount: number;
          treatmentDuration: number;
          annotationsCount: number;
          wordsCount: number;
        };
        total: number;
      };
    };

    documentStatistics: {
      in: {
        documentNumber: number;
      };
      out: (Omit<statisticType, 'treatmentsSummary'> & {
        treatmentsSummary: {
          id?: string;
          statId: string;
          treatmentDuration: number;
          name?: string;
        }[];
      })[];
    };

    annotations: {
      in: {
        documentId: string;
      };
      out: annotationType[];
    };

    annotationsDiffDetails: {
      in: {
        documentId: string;
      };
      out: {
        addedAnnotations: {
          text: string;
          textStart: number;
          addedAnnotation: annotationType;
        }[];
        deletedAnnotations: {
          text: string;
          textStart: number;
          deletedAnnotation: annotationType;
        }[];
        resizedBiggerAnnotations: {
          text: string;
          textStart: number;
          annotationBefore: annotationType;
          annotationAfter: annotationType;
        }[];
        resizedSmallerAnnotations: {
          text: string;
          textStart: number;
          annotationBefore: annotationType;
          annotationAfter: annotationType;
        }[];
        categoryChangedAnnotations: {
          text: string;
          textStart: number;
          annotationBefore: annotationType;
          annotationAfter: annotationType;
        }[];
      };
    };

    anonymizedDocumentText: {
      in: {
        documentId: string;
      };
      out: string;
    };

    availableStatisticFilters: {
      out: {
        publicationCategories: string[];
        maxDate?: number;
        minDate?: number;
        routes: documentRouteType[];
        importers: documentImporterType[];
        sources: string[];
        jurisdictions: string[];
      };
    };

    counts: {
      out: {
        documents: Record<documentStatusType, number>;
        unreadProblemReports: number;
      };
    };

    document: {
      in: {
        documentId: string;
      };
      out: documentType;
    };

    documentsForUser: {
      in: {
        documentsMaxCount: number;
      };
      out: {
        document: documentType;
        assignationId: string;
      }[];
    };

    problemReportsWithDetails: {
      out: {
        problemReport: problemReportType;
        user: {
          email: userType['email'];
          name: userType['name'];
        };
        document?: documentRowDocumentType & { reviewStatus: documentType['reviewStatus'] };
      }[];
    };

    documentStatus: {
      in: {
        documentId: string;
      };
      out: documentStatusType;
    };

    settings: {
      out: {
        json: string;
      };
    };

    documents: {
      in: {
        view: documentViewType;
      };
      out: documentRowsType<documentViewType>;
    };

    personalStatistics: {
      out: {
        day: number;
        total: number;
      }[];
    };

    workingUsers: {
      out: userType[];
    };

    preAssignations: {
      out: {
        preAssignation: preAssignationType;
        userName: userType['name'];
      }[];
    };
  };

  post: {
    assignDocumentToUser: {
      in: {
        documentId: string;
        userId: string;
      };
      out: documentType;
    };

    deleteProblemReport: {
      in: {
        problemReportId: string;
      };
      out: void;
    };

    deletePreAssignation: {
      in: {
        preAssignationId: string;
      };

      out: void;
    };

    deleteHumanTreatmentsForDocument: {
      in: {
        documentId: string;
      };
      out: void;
    };

    deleteDocument: {
      in: {
        documentId: string;
      };
      out: void;
    };

    problemReport: {
      in: {
        documentId: string;
        problemType: 'bug' | 'annotationProblem' | 'suggestion';
        problemText: string;
      };

      out: void;
    };

    updateDocumentStatus: {
      in: {
        documentId: string;
        status: documentStatusType;
      };
      out: documentType;
    };

    updateProblemReportHasBeenRead: {
      in: {
        problemReportId: string;
        hasBeenRead: boolean;
      };
      out: void;
    };

    treatmentActivity: {
      in: {
        assignationId: string;
        /** The elapsed time since the last activity is added to the treatment duration only if the user was active */
        isActive: boolean;
      };
      out: void;
    };

    /** Updates the treatment of the assignation, or with a documentId (admin only) the one of the user for the document */
    updateTreatment: {
      in: {
        annotationsDiff: annotationsDiffType;
        assignationId?: string;
        documentId?: string;
      };
      out: void;
    };

    createPreAssignation: {
      in: {
        userId: string;
        source: string;
        number: string;
      };
      out: void;
    };
  };
};

export type apiSchemaType = {
  get: ApiSchema['get'];
  post: ApiSchema['post'];
};

export type apiSchemaMethodNameType = keyof apiSchemaType;
