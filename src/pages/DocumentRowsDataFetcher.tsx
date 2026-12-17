import React, { ReactElement } from 'react';
import { documentRowsType, documentViewType } from 'src/api/apiSchema';
import { apiCaller, useApi } from '../api';
import { DataFetcher } from './DataFetcher';

export { DocumentRowsDataFetcher };

function DocumentRowsDataFetcher<viewT extends documentViewType>(props: {
  view: viewT;
  children: (fetched: {
    documentRows: documentRowsType<viewT>;
    refetch: () => void;
    isLoading: boolean;
  }) => ReactElement;
}) {
  const documentRowsFetchInfo = useApi(fetchDocumentRows<viewT>, props.view);

  return (
    <DataFetcher
      buildComponentWithData={(documentRows: documentRowsType<viewT>) =>
        props.children({
          documentRows,
          refetch: documentRowsFetchInfo.refetch,
          isLoading: documentRowsFetchInfo.status !== 'success' || documentRowsFetchInfo.isRefetching,
        })
      }
      fetchInfo={documentRowsFetchInfo}
      route={'documents'}
    />
  );
}

async function fetchDocumentRows<viewT extends documentViewType>(view: viewT) {
  const { data, statusCode } = await apiCaller.get<'documents'>('documents', { view });
  // The rows depend on the view
  return { data: data as documentRowsType<viewT>, statusCode };
}
