import request from '/utils/request';

export function listtest(query) {
  return request({
    url: '/rekbnr/list',
    method: 'get',
    params: query
  });
}